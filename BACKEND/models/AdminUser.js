const mongoose = require('mongoose');

// One team member of the admin panel / estimate page, managed in Admin -> Settings by a super admin.
// permissions: what this person may use (see PERMISSIONS in adminAuth.js).
const adminUserSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, trim: true, lowercase: true },
  name: { type: String, trim: true, default: '' },
  permissions: { type: [String], default: [] },
  active: { type: Boolean, default: true },
  note: { type: String, trim: true, default: '' },
  addedBy: { type: String, default: '' },
  updatedBy: { type: String, default: '' },
  lastSeenAt: { type: Date },
}, { collection: 'admin_users', timestamps: true });

module.exports = mongoose.model('AdminUser', adminUserSchema);
