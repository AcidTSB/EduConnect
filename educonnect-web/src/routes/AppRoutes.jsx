import { Navigate, Route, Routes } from 'react-router-dom';
import LandingPage from '../pages/public/LandingPage.jsx';
import LoginPage from '../pages/auth/LoginPage.jsx';
import RegisterPage from '../pages/auth/RegisterPage.jsx';
import OpportunitiesPage from '../pages/public/OpportunitiesPage.jsx';
import OpportunityDetailPage from '../pages/public/OpportunityDetailPage.jsx';
import UnauthorizedPage from '../pages/unauthorized/UnauthorizedPage.jsx';
import StudentDashboardPage from '../pages/student/StudentDashboardPage.jsx';
import StudentProfilePage from '../pages/student/StudentProfilePage.jsx';
import StudentBookmarksPage from '../pages/student/BookmarksPage.jsx';
import StudentApplicationsPage from '../pages/student/ApplicationsPage.jsx';
import ProviderDashboardPage from '../pages/provider/ProviderDashboardPage.jsx';
import ProviderOpportunitiesPage from '../pages/provider/ProviderOpportunitiesPage.jsx';
import ProviderOpportunityFormPage from '../pages/provider/ProviderOpportunityFormPage.jsx';
import ProviderApplicationsPage from '../pages/provider/ProviderApplicationsPage.jsx';
import AdminDashboardPage from '../pages/admin/AdminDashboardPage.jsx';
import AdminUsersPage from '../pages/admin/AdminUsersPage.jsx';
import AdminOpportunitiesPage from '../pages/admin/AdminOpportunitiesPage.jsx';
import ProtectedRoute from './ProtectedRoute.jsx';
import RoleBasedRoute from './RoleBasedRoute.jsx';
import PublicOnlyRoute from './PublicOnlyRoute.jsx';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/unauthorized" element={<UnauthorizedPage />} />
      <Route path="/opportunities" element={<OpportunitiesPage />} />
      <Route path="/opportunities/:id" element={<OpportunityDetailPage />} />

      <Route element={<PublicOnlyRoute />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<RoleBasedRoute allowedRoles={['STUDENT']} />}>
          <Route path="/student/dashboard" element={<StudentDashboardPage />} />
          <Route path="/student/profile" element={<StudentProfilePage />} />
          <Route path="/student/bookmarks" element={<StudentBookmarksPage />} />
          <Route path="/student/applications" element={<StudentApplicationsPage />} />
        </Route>

        <Route element={<RoleBasedRoute allowedRoles={['PROVIDER']} />}>
          <Route path="/provider/dashboard" element={<ProviderDashboardPage />} />
          <Route path="/provider/opportunities" element={<ProviderOpportunitiesPage />} />
          <Route path="/provider/opportunities/new" element={<ProviderOpportunityFormPage mode="create" />} />
          <Route path="/provider/opportunities/:id/edit" element={<ProviderOpportunityFormPage mode="edit" />} />
          <Route path="/provider/opportunities/:id/applications" element={<ProviderApplicationsPage />} />
        </Route>

        <Route element={<RoleBasedRoute allowedRoles={['ADMIN']} />}>
          <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
          <Route path="/admin/users" element={<AdminUsersPage />} />
          <Route path="/admin/opportunities" element={<AdminOpportunitiesPage />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
