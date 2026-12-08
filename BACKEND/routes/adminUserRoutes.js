// Admin -> Settings: who may use the admin panel and the estimate page, and what each person may do.
// Only super admins (SUPER_ADMINS, default it@urbaneliving.in) can change it.
const express = require('express');
const AdminUser = require('../models/AdminUser');
const {
  requireLogin, requirePermission, getAccess, clearAccessCache, superAdmins, adminEmails, PERMISSIONS,
} = require('../adminAuth');

const router = express.Router();
const EMAIL = /^[^\s@<>]+@[^\s@<>]+\.[a-z]{2,}$/i;
const clean = (v, max) => String(v == null ? '' : v).replace(/[<>]/g, '').trim().slice(0, max);
const cleanPerms = (list) => [...new Set((Array.isArray(list) ? list : []).filter((p) => PERMISSIONS.includes(p)))];

// The logged-in person's own access (used by the admin panel and the estimate page)
router.get('/me', requireLogin, async (req, res) => {
  try {
    const access = await getAccess(req.user.email);
    if (access.permissions.length) {
      AdminUser.updateOne({ email: access.email }, { $set: { lastSeenAt: new Date() } }).catch(() => {});
    }
    res.set('Cache-Control', 'no-store');
    res.json(access);
  } catch (err) {
    res.status(500).json({ error: 'Could not check access' });
  }
});

// Super admin: everyone in Settings
router.get('/users', requirePermission('settings'), async (req, res) => {
  try {
    const users = await AdminUser.find({}).sort({ email: 1 }).lean();
    res.set('Cache-Control', 'no-store');
    res.json({ users, superAdmins: superAdmins(), permissions: PERMISSIONS, configured: users.length > 0, oldAdmins: adminEmails() });
  } catch (err) {
    res.status(500).json({ error: 'Could not load the team' });
  }
});

// Super admin: add or change one person
router.put('/users/:email', requirePermission('settings'), async (req, res) => {
  const email = clean(req.params.email, 120).toLowerCase();
  if (!EMAIL.test(email)) return res.status(400).json({ error: 'Please enter a valid email' });
  if (superAdmins().includes(email)) return res.status(400).json({ error: 'Super admins always have every permission' });
  const b = req.body || {};
  const doc = {
    email,
    name: clean(b.name, 80),
    note: clean(b.note, 200),
    permissions: cleanPerms(b.permissions),
    active: b.active !== false,
    updatedBy: req.admin.email,
  };
  try {
    const saved = await AdminUser.findOneAndUpdate(
      { email },
      { $set: doc, $setOnInsert: { addedBy: req.admin.email } },
      { upsert: true, new: true, setDefaultsOnInsert: true },
    );
    clearAccessCache();
    res.json(saved);
  } catch (err) {
    res.status(500).json({ error: 'Save failed' });
  }
});

// Super admin: remove one person
router.delete('/users/:email', requirePermission('settings'), async (req, res) => {
  try {
    await AdminUser.deleteOne({ email: clean(req.params.email, 120).toLowerCase() });
    clearAccessCache();
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Delete failed' });
  }
});

// Super admin: bring in the old lists in one go (existing permissions are kept and added to)
router.post('/users/import', requirePermission('settings'), async (req, res) => {
  const list = Array.isArray(req.body && req.body.users) ? req.body.users.slice(0, 200) : [];
  let count = 0;
  try {
    for (const u of list) { // eslint-disable-line no-restricted-syntax
      const email = clean(u.email, 120).toLowerCase();
      if (!EMAIL.test(email) || superAdmins().includes(email)) continue; // eslint-disable-line no-continue
      const perms = cleanPerms(u.permissions);
      await AdminUser.updateOne( // eslint-disable-line no-await-in-loop
        { email },
        { $addToSet: { permissions: { $each: perms } }, $setOnInsert: { email, addedBy: req.admin.email, active: true, name: clean(u.name, 80) }, $set: { updatedBy: req.admin.email } },
        { upsert: true },
      );
      count += 1;
    }
    clearAccessCache();
    res.json({ success: true, count });
  } catch (err) {
    res.status(500).json({ error: 'Import failed' });
  }
});

module.exports = router;
