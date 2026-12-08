// Who is logged in and what they may do (Admin -> Settings). Asks the backend: GET /api/admin/me
// Returns { email, super, permissions, isAdmin, configured, offline }
// If the server cannot be reached (Render waking up), it falls back to the old lists in config/admins.js,
// so the team is never locked out; the backend still checks every change on its side.
import axios from 'axios';
import { API_BASE_URL } from '../data/siteData';
import { isAdminEmail, ESTIMATE_EMAILS, PANEL_PERMISSIONS, SUPER_ADMIN } from '../config/admins';

const ALL = ['leads', 'designs', 'blogs', 'images', 'sections', 'estimate'];

const fallback = (email) => {
  const e = String(email || '').toLowerCase();
  if (e === SUPER_ADMIN) return { email: e, super: true, permissions: [...ALL, 'settings'], isAdmin: true, configured: false, offline: true };
  const permissions = [...(isAdminEmail(e) ? PANEL_PERMISSIONS : []), ...(ESTIMATE_EMAILS.includes(e) ? ['estimate'] : [])];
  return { email: e, super: false, permissions, isAdmin: permissions.some((p) => PANEL_PERMISSIONS.includes(p)), configured: false, offline: true };
};

// user = a Firebase user (admin login or estimate login)
export const fetchAccess = async (user, { timeout = 70000 } = {}) => {
  if (!user) return null;
  try {
    const token = await user.getIdToken();
    const res = await axios.get(`${API_BASE_URL}/api/admin/me`, { headers: { Authorization: `Bearer ${token}` }, timeout });
    const a = res.data || {};
    // Settings not set up yet: the backend uses its own short list; also honour the estimate list here
    if (!a.configured && !a.super && ESTIMATE_EMAILS.includes(String(a.email || '').toLowerCase()) && !(a.permissions || []).includes('estimate')) {
      a.permissions = [...(a.permissions || []), 'estimate'];
    }
    return { ...a, permissions: a.permissions || [], offline: false };
  } catch (err) {
    if (err.response && (err.response.status === 401 || err.response.status === 403)) {
      return { email: user.email, super: false, permissions: [], isAdmin: false, configured: true, offline: false };
    }
    return fallback(user.email); // server not reachable
  }
};

export const can = (access, permission) => !!access && (access.super || (access.permissions || []).includes(permission));
