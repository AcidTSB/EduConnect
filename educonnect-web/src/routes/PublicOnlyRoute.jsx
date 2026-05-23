import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { getDashboardPath } from '../utils/roles.js';

export default function PublicOnlyRoute() {
  const { ready, isAuthenticated, user } = useAuth();

  if (!ready) return null;

  if (isAuthenticated) {
    return <Navigate to={getDashboardPath(user?.role)} replace />;
  }

  return <Outlet />;
}
