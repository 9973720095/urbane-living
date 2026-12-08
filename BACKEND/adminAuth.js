// Admin-only API protection.
// The admin panel logs in with Google (Firebase). Every admin request sends the Firebase ID token:
//   Authorization: Bearer <token>
// This file checks that token with Google's public keys (no extra npm package, no secret needed)
// and lets the request through only when that person has the permission the API needs.
//
// WHO MAY DO WHAT is set in Admin -> Settings by a SUPER ADMIN (stored in MongoDB, models/AdminUser.js):
//   leads, designs, blogs, images, sections  -> parts of the admin panel
//   estimate                                 -> the /estimate page
// Super admins (SUPER_ADMINS, default it@urbaneliving.in) can do everything, including Settings.
// Until the first team member is saved in Settings, the old lists still work (ADMIN_EMAILS below),
// so nobody is locked out while it is being set up.
//
// Settings (Render -> Environment, optional):
//   SUPER_ADMINS             comma separated super admin emails (default: it@urbaneliving.in)
//   ADMIN_EMAILS             old admin list, used only until Settings has team members
//   FIREBASE_PROJECT_ID      Firebase project of the admin login (default: urbane-admin)
//   EXTRA_FIREBASE_PROJECTS  other Firebase projects whose logins are accepted (default: urbane-living-official,
//                            the login of the estimate page)

const https = require('https');
const crypto = require('crypto');

const PROJECT_ID = process.env.FIREBASE_PROJECT_ID || 'urbane-admin';
const PROJECTS = [PROJECT_ID, ...String(process.env.EXTRA_FIREBASE_PROJECTS || 'urbane-living-official').split(',')]
  .map((p) => p.trim())
  .filter(Boolean);

// Everything a team member can be allowed to do
const PERMISSIONS = ['leads', 'designs', 'blogs', 'images', 'sections', 'estimate'];
// permissions that open the admin panel (estimate alone does not)
const PANEL_PERMISSIONS = ['leads', 'designs', 'blogs', 'images', 'sections'];

const superAdmins = () =>
  String(process.env.SUPER_ADMINS || 'it@urbaneliving.in').split(',').map((e) => e.trim().toLowerCase()).filter(Boolean);

// Keep this list the same as src/config/admins.js on the website
const DEFAULT_ADMINS = [
  'abhishek@urbaneliving.in',
  'it@urbaneliving.in',
  'askabhi139@gmail.com'
];

const adminEmails = () =>
  (process.env.ADMIN_EMAILS ? process.env.ADMIN_EMAILS.split(',') : DEFAULT_ADMINS)
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);

const CERTS_URL = 'https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com';

// Google's signing certificates, cached as long as Google allows (Cache-Control max-age)
let certCache = { at: 0, maxAge: 0, certs: null };
const fetchCerts = () =>
  new Promise((resolve, reject) => {
    https
      .get(CERTS_URL, { timeout: 10000 }, (res) => {
        let body = '';
        res.setEncoding('utf8');
        res.on('data', (c) => { body += c; });
        res.on('end', () => {
          if (res.statusCode !== 200) return reject(new Error(`Google certs HTTP ${res.statusCode}`));
          const age = /max-age=(\d+)/.exec(res.headers['cache-control'] || '');
          try {
            resolve({ certs: JSON.parse(body), maxAge: age ? Number(age[1]) * 1000 : 3600 * 1000 });
          } catch (e) { reject(e); }
        });
      })
      .on('timeout', function onTimeout() { this.destroy(new Error('Google certs timed out')); })
      .on('error', reject);
  });

const getCerts = async () => {
  if (certCache.certs && Date.now() - certCache.at < certCache.maxAge) return certCache.certs;
  const { certs, maxAge } = await fetchCerts();
  certCache = { at: Date.now(), maxAge, certs };
  return certs;
};

const b64urlJson = (part) => JSON.parse(Buffer.from(part, 'base64url').toString('utf8'));

// Returns the token's data when it is a valid Firebase ID token of this project, else throws
const verifyFirebaseToken = async (token, certsLoader = getCerts) => {
  const parts = String(token || '').split('.');
  if (parts.length !== 3) throw new Error('Malformed token');
  const [h, p, s] = parts;
  const header = b64urlJson(h);
  const payload = b64urlJson(p);

  if (header.alg !== 'RS256') throw new Error('Wrong algorithm');
  const certs = await certsLoader();
  const cert = certs[header.kid];
  if (!cert) throw new Error('Unknown signing key');

  const ok = crypto.verify('RSA-SHA256', Buffer.from(`${h}.${p}`), cert, Buffer.from(s, 'base64url'));
  if (!ok) throw new Error('Bad signature');

  const now = Math.floor(Date.now() / 1000);
  if (!PROJECTS.includes(payload.aud)) throw new Error('Token is for another project');
  if (payload.iss !== `https://securetoken.google.com/${payload.aud}`) throw new Error('Wrong issuer');
  if (!payload.sub) throw new Error('No user');
  if (!(payload.exp > now - 30)) throw new Error('Token expired');
  if (payload.iat > now + 300) throw new Error('Token from the future');
  return payload;
};

// ---------- who may do what ----------
let AdminUser = null;
const model = () => {
  if (!AdminUser) AdminUser = require('./models/AdminUser'); // eslint-disable-line global-require
  return AdminUser;
};

// short cache, so every request does not hit the database
let cache = { at: 0, configured: false, users: new Map() };
const CACHE_MS = 60 * 1000;
const clearAccessCache = () => { cache = { at: 0, configured: false, users: new Map() }; };

const loadUsers = async () => {
  if (Date.now() - cache.at < CACHE_MS) return cache;
  const rows = await model().find({}, { email: 1, permissions: 1, active: 1, name: 1 }).lean();
  cache = { at: Date.now(), configured: rows.length > 0, users: new Map(rows.map((r) => [r.email, r])) };
  return cache;
};

// { email, super, permissions, isAdmin, configured }
const getAccess = async (email) => {
  const e = String(email || '').toLowerCase();
  if (superAdmins().includes(e)) {
    return { email: e, super: true, permissions: [...PERMISSIONS, 'settings'], isAdmin: true, configured: true };
  }
  const { configured, users } = await loadUsers();
  let permissions = [];
  if (configured) {
    const u = users.get(e);
    permissions = u && u.active !== false ? (u.permissions || []).filter((p) => PERMISSIONS.includes(p)) : [];
  } else if (adminEmails().includes(e)) {
    permissions = [...PERMISSIONS]; // old list, until Settings is set up
  }
  return { email: e, super: false, permissions, isAdmin: permissions.some((p) => PANEL_PERMISSIONS.includes(p)), configured };
};

// reads and checks the login token; sets req.user = { email }
const readUser = async (req) => {
  const m = /^Bearer\s+(.+)$/i.exec(req.get('authorization') || '');
  if (!m) { const err = new Error('Admin login required'); err.status = 401; throw err; }
  let user;
  try {
    user = await verifyFirebaseToken(m[1]);
  } catch (e) {
    const err = new Error('Admin login expired, please log in again'); err.status = 401; throw err;
  }
  const email = String(user.email || '').toLowerCase();
  if (!email || user.email_verified === false) { const err = new Error('This account has no verified email'); err.status = 403; throw err; }
  return { email, project: user.aud };
};

// any logged-in Google account (used by /api/admin/me)
const requireLogin = async (req, res, next) => {
  try {
    req.user = await readUser(req);
    return next();
  } catch (err) {
    return res.status(err.status || 401).json({ error: err.message });
  }
};

// Express middleware: only people with this permission pass (no permission given = anyone who can open the admin panel)
const requirePermission = (permission) => async (req, res, next) => {
  try {
    const { email } = await readUser(req);
    const access = await getAccess(email);
    const ok = permission === 'settings' ? access.super : permission ? access.permissions.includes(permission) : access.isAdmin;
    if (!ok) return res.status(403).json({ error: permission ? `Your account (${email}) has no "${permission}" permission. Ask the admin to allow it in Settings.` : 'This account is not an admin' });
    req.admin = { email, access };
    return next();
  } catch (err) {
    return res.status(err.status || 401).json({ error: err.message });
  }
};

const requireAdmin = requirePermission(null);

// For tools that use the sheet sync key: x-sync-key = SHEET_SYNC_KEY, or an admin login
const requireAdminOrSyncKey = (req, res, next) => {
  const key = process.env.SHEET_SYNC_KEY;
  if (key && req.get('x-sync-key') === key) return next();
  return requireAdmin(req, res, next);
};

// sheet sync key OR an admin login with this permission
const requirePermissionOrSyncKey = (permission) => (req, res, next) => {
  const key = process.env.SHEET_SYNC_KEY;
  if (key && req.get('x-sync-key') === key) return next();
  return requirePermission(permission)(req, res, next);
};

module.exports = {
  requireAdmin,
  requireAdminOrSyncKey,
  requirePermission,
  requirePermissionOrSyncKey,
  requireLogin,
  getAccess,
  clearAccessCache,
  verifyFirebaseToken,
  adminEmails,
  superAdmins,
  PERMISSIONS,
  PANEL_PERMISSIONS,
};