import { LogOut } from 'lucide-react';
import { NavLink, Link } from 'react-router-dom';
import { cn } from '../../utils/cn.js';
import { roleMenus } from '../../constants/navigation.js';
import { Button } from '../common/Button.jsx';

export function Sidebar({ role = 'student', onLogout, onNavigate }) {
  const items = roleMenus[role] ?? roleMenus.student;

  return (
    <aside className="flex h-full flex-col border-r border-border bg-white px-4 py-5">
      <Link to="/" className="flex items-center gap-3 px-2 pb-6">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-600 text-white shadow-glow">EC</div>
        <div>
          <p className="text-base font-extrabold tracking-tight text-ink">EduConnect</p>
          <p className="text-xs text-body">{role.charAt(0).toUpperCase() + role.slice(1)} Portal</p>
        </div>
      </Link>

      <div className="mb-4 px-2">
        <Button as={Link} to={role === 'student' ? '/opportunities' : role === 'provider' ? '/provider/opportunities/new' : '/admin/dashboard'} className="w-full">
          {role === 'student' ? 'Khám phá cơ hội' : role === 'provider' ? 'Tạo cơ hội mới' : 'Xem dashboard'}
        </Button>
      </div>

      <nav className="flex flex-1 flex-col gap-1 px-1">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onNavigate}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition-all duration-200 hover:-translate-y-px hover:bg-primary-50',
                  isActive ? 'bg-primary-600 text-white shadow-glow hover:bg-primary-600' : 'text-body',
                )
              }
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="mt-auto border-t border-border pt-4">
        <Button variant="ghost" className="w-full justify-start text-body" onClick={onLogout}>
          <LogOut className="h-4 w-4" />
          Logout
        </Button>
      </div>
    </aside>
  );
}
