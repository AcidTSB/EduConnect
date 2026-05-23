export const rolePaths = {
  STUDENT: '/student/dashboard',
  PROVIDER: '/provider/dashboard',
  ADMIN: '/admin/dashboard',
};

export function normalizeRole(role) {
  if (!role) return '';
  return String(role).trim().toUpperCase();
}

export function toClientRole(role) {
  return normalizeRole(role).toLowerCase();
}

export function getDashboardPath(role) {
  return rolePaths[normalizeRole(role)] ?? '/login';
}
