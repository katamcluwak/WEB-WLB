const KCBI_TABS = ['articles'];
const MAJELIS_TABS = ['overview', 'articles', 'majelis', 'viharas'];
const DPD_TABS = ['overview', 'articles', 'dpd', 'aspirations'];

const GENERAL_TABS = [
  'overview',
  'articles',
  'agendas',
  'magazines',
  'waisak-books',
  'organization',
  'majelis',
  'dpd',
  'dpd-accounts',
  'majelis-accounts',
  'viharas',
  'liturgy',
  'video',
  'waisak',
  'baksos',
  'aspirations',
  'stats',
  'backup',
  'settings'
];

const ADMIN_ONLY_TABS = [
  'warta-dunia',
  'tipitaka',
  'social-share',
  'modules',
  'roles',
  'cloudflare'
];

const SUPER_ADMIN_ONLY_TABS = ['reports'];

/**
 * Resolves a saved/requested admin tab ID against the user's RBAC role
 * and the set of valid tabs rendered by AdminDashboard, returning a safe fallback.
 */
export function resolveValidAdminTab(savedTab, currentUser) {
  const isKcbi = currentUser?.username === 'kcbi' || currentUser?.role === 'Pengurus KCBI';
  if (isKcbi) {
    return KCBI_TABS.includes(savedTab) ? savedTab : 'articles';
  }

  if (currentUser?.role === 'Pengurus Majelis') {
    return MAJELIS_TABS.includes(savedTab) ? savedTab : 'overview';
  }

  if (currentUser?.role === 'Pengurus DPD') {
    return DPD_TABS.includes(savedTab) ? savedTab : 'overview';
  }

  const isSuperAdmin = currentUser?.role === 'Super Administrator';
  const isAdmin = currentUser?.role === 'Administrator' || isSuperAdmin;

  const allowedTabs = [
    ...GENERAL_TABS,
    ...(isAdmin ? ADMIN_ONLY_TABS : []),
    ...(isSuperAdmin ? SUPER_ADMIN_ONLY_TABS : [])
  ];

  return allowedTabs.includes(savedTab) ? savedTab : 'articles';
}
