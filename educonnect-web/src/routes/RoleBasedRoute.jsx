import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { getDashboardPath, normalizeRole, toClientRole } from '../utils/roles.js';

export default function RoleBasedRoute({ allowedRoles = [] }) {
  const { ready, isAuthenticated, user } = useAuth();

  if (!ready) return null;

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const currentRole = normalizeRole(user?.role);
  const normalizedAllowedRoles = allowedRoles.map((role) => normalizeRole(role));

  if (normalizedAllowedRoles.length > 0 && !normalizedAllowedRoles.includes(currentRole)) {
    return <Navigate to={getDashboardPath(toClientRole(currentRole))} replace />;
  }

  return <Outlet />;
}
