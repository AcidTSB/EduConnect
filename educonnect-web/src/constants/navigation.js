import { BookOpen, Building2, FolderKanban, LayoutDashboard, LogOut, PenTool, Sparkles, Users, FileText, Bookmark, ClipboardList } from 'lucide-react';

export const publicNavLinks = [
  { label: 'Cơ hội', to: '/opportunities' },
  { label: 'Dành cho sinh viên', to: '/student/dashboard' },
  { label: 'Dành cho đơn vị', to: '/provider/dashboard' },
  { label: 'Đăng nhập', to: '/login' },
];

export const roleMenus = {
  student: [
    { label: 'Dashboard', to: '/student/dashboard', icon: LayoutDashboard },
    { label: 'Khám phá', to: '/opportunities', icon: Sparkles },
    { label: 'Bookmarks', to: '/student/bookmarks', icon: Bookmark },
    { label: 'Applications', to: '/student/applications', icon: ClipboardList },
    { label: 'Profile', to: '/student/profile', icon: FileText },
  ],
  provider: [
    { label: 'Dashboard', to: '/provider/dashboard', icon: LayoutDashboard },
    { label: 'Opportunities', to: '/provider/opportunities', icon: FolderKanban },
    { label: 'New Opportunity', to: '/provider/opportunities/new', icon: PenTool },
    { label: 'Applications', to: '/provider/opportunities/opp-1/applications', icon: Users },
  ],
  admin: [
    { label: 'Dashboard', to: '/admin/dashboard', icon: LayoutDashboard },
    { label: 'Users', to: '/admin/users', icon: Users },
    { label: 'Opportunities', to: '/admin/opportunities', icon: BookOpen },
  ],
};

export const footerLinks = [
  { label: 'Terms', to: '#' },
  { label: 'Privacy', to: '#' },
  { label: 'Help Center', to: '#' },
];

export const utilityLinks = [
  { label: 'Logout', icon: LogOut },
  { label: 'Security', icon: Building2 },
];
