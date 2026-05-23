import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { MobileSidebar } from './MobileSidebar.jsx';
import { Sidebar } from './Sidebar.jsx';
import { Topbar } from './Topbar.jsx';

const titleMap = {
  student: {
    '/student/dashboard': ['Xin chào, Nguyễn Văn A', 'Theo dõi học bổng, cơ hội học tập và hồ sơ của bạn.'],
    '/student/profile': ['Student Profile', 'Quản lý hồ sơ học thuật, kỹ năng và bio.'],
    '/student/bookmarks': ['Bookmarks', 'Các cơ hội bạn đã lưu để xem lại sau.'],
    '/student/applications': ['My Applications', 'Theo dõi trạng thái các hồ sơ đã ứng tuyển.'],
  },
  provider: {
    '/provider/dashboard': ['Provider Dashboard', 'Quản lý cơ hội, lượt ứng tuyển và hiệu suất đăng tuyển.'],
    '/provider/opportunities': ['My Opportunities', 'Quản lý tất cả cơ hội đã đăng.'],
    '/provider/opportunities/new': ['Create Opportunity', 'Tạo hoặc chỉnh sửa cơ hội học tập.'],
  },
  admin: {
    '/admin/dashboard': ['Admin Dashboard', 'Tổng quan hệ thống, users và opportunities.'],
    '/admin/users': ['User Management', 'Kiểm soát tài khoản và trạng thái người dùng.'],
    '/admin/opportunities': ['Opportunity Management', 'Quản lý toàn bộ cơ hội trên hệ thống.'],
  },
};

export function DashboardLayout({ role = 'student', children }) {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, logout } = useAuth();

  const currentUser = user ?? {
    name: 'Demo User',
    role: role.charAt(0).toUpperCase() + role.slice(1),
    avatar: role.slice(0, 2).toUpperCase(),
  };

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const [title, subtitle] = useMemo(() => {
    const entries = titleMap[role] ?? {};
    return entries[location.pathname] ?? ['EduConnect', 'A clean academic opportunity portal.'];
  }, [location.pathname, role]);

  return (
    <div className="flex min-h-full bg-surface text-ink">
      <div className="hidden w-[280px] lg:block">
        <Sidebar role={role} onLogout={logout} />
      </div>
      <MobileSidebar open={mobileOpen} role={role} onClose={() => setMobileOpen(false)} onLogout={logout} />
      <div className="min-w-0 flex-1">
        <Topbar title={title} subtitle={subtitle} onMenuClick={() => setMobileOpen(true)} currentUser={currentUser} />
        <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
