import { Link, NavLink } from 'react-router-dom';
import { Menu, School, Sparkles } from 'lucide-react';
import { Button } from '../common/Button.jsx';
import { cn } from '../../utils/cn.js';
import { footerLinks, publicNavLinks } from '../../constants/navigation.js';

export function PublicLayout({ children, compact = false }) {
  return (
    <div className="min-h-full bg-surface text-ink">
      <header className="sticky top-0 z-40 border-b border-border/70 bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-600 text-white shadow-glow">
              <School className="h-5 w-5" />
            </div>
            <div>
              <p className="text-base font-extrabold tracking-tight text-ink">EduConnect</p>
              <p className="text-xs text-body">Academic Portal</p>
            </div>
          </Link>
          <nav className="hidden items-center gap-1 lg:flex">
            {publicNavLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    'rounded-full px-4 py-2 text-sm font-medium transition-colors hover:bg-slate-100',
                    isActive ? 'bg-primary-50 text-primary-700' : 'text-body',
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" as={Link} to="/login" className="hidden sm:inline-flex">
              Đăng nhập
            </Button>
            <Button size="sm" as={Link} to="/register">
              Tạo tài khoản
            </Button>
            <Button variant="soft" size="sm" className="lg:hidden">
              <Menu className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>
      <main>{children}</main>
      {!compact ? (
        <footer className="border-t border-border bg-white">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-3 lg:px-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary-600 text-white">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-semibold text-ink">EduConnect</p>
                  <p className="text-sm text-body">Academic Portal</p>
                </div>
              </div>
              <p className="max-w-sm text-sm leading-6 text-body">
                Nền tảng kết nối sinh viên với các cơ hội học tập, nghiên cứu và phát triển nghề nghiệp.
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Links</p>
              <div className="mt-4 grid gap-3 text-sm text-body">
                {footerLinks.map((item) => (
                  <Link key={item.label} to={item.to} className="hover:text-primary-700">
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
            <div className="rounded-3xl bg-primary-50 p-6">
              <p className="text-sm font-semibold text-primary-700">UI demo ready</p>
              <p className="mt-2 text-sm leading-6 text-body">
                Giao diện mock hoàn chỉnh để demo đồ án, portfolio và kết nối backend ở giai đoạn sau.
              </p>
            </div>
          </div>
        </footer>
      ) : null}
    </div>
  );
}
