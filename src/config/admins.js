// WHO MAY DO WHAT is now set in Admin -> Settings by the super admin (it@urbaneliving.in).
// The two lists below are only a BACKUP: they are used until Settings has team members, or when the
// server cannot be reached. Settings can import them in one click ("Import current lists").
// Admin panel (old list):
export const ADMIN_EMAILS = [
  "urbanelivingofficial@gmail.com",
  "askabhi139@gmail.com",
  "abhishek@urbaneliving.in",
  "digvijay@urbaneliving.in",
  "it@urbaneliving.in"
].map((e) => e.toLowerCase().trim());

export const isAdminEmail = (email) =>
  ADMIN_EMAILS.includes(String(email || '').toLowerCase().trim());
// Estimate page (old list)
export const ESTIMATE_EMAILS = [
  "digvijay@urbaneliving.in",
  "abhishek@urbaneliving.in",
  "vibhooti@urbaneliving.in",
  "sales1@urbaneliving.in",
  "accounts@urbaneliving.in",
  "sales2@urbaneliving.in",
  "it@urbaneliving.in",
  "design1@urbaneliving.in",
  "sales3@urbaneliving.in",
  "askabhi139@gmail.com",
  "urbanelivingofficial@gmail.com",
  "sales4@urbaneliving.in"
].map((e) => e.toLowerCase().trim());

export const SUPER_ADMIN = 'it@urbaneliving.in';

// Everything a team member can be allowed to do (same keys as BACKEND/adminAuth.js PERMISSIONS)
export const PERMISSION_INFO = [
  { key: 'estimate', label: 'Estimate page', text: 'Open /estimate: make, save and print client estimates' },
  { key: 'images', label: 'Website photos', text: 'Change, hide, re-order and add photos on every page' },
  { key: 'sections', label: 'Page sections', text: 'Add, edit and remove extra sections on pages' },
  { key: 'blogs', label: 'Blogs', text: 'Write, edit and delete blog posts' },
  { key: 'designs', label: 'App designs', text: 'Bedroom / Kitchen / Living / Wardrobe design lists for the app' },
  { key: 'leads', label: 'Leads', text: 'See and edit customer leads (phone numbers, addresses)' },
];
export const PANEL_PERMISSIONS = ['leads', 'designs', 'blogs', 'images', 'sections'];

// Ready-made roles for quick setup
export const ROLE_PRESETS = [
  { key: 'design', label: 'Design team', permissions: ['images', 'sections', 'designs', 'estimate'] },
  { key: 'sales', label: 'Sales team', permissions: ['estimate', 'leads'] },
  { key: 'content', label: 'Content / SEO', permissions: ['blogs', 'images', 'sections'] },
  { key: 'manager', label: 'Manager (all)', permissions: ['estimate', 'images', 'sections', 'blogs', 'designs', 'leads'] },
];
