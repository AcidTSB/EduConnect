import { Bell, Menu, Search, UserCircle2 } from 'lucide-react';
import { Button } from '../common/Button.jsx';
import { Input } from '../common/Input.jsx';

export function Topbar({ title, subtitle, onMenuClick, currentUser }) {
  const displayName = currentUser?.name || currentUser?.fullName || 'Demo User';
  const rawRole = currentUser?.role || 'Student';
  const displayRole = rawRole.charAt(0).toUpperCase() + rawRole.slice(1).toLowerCase();
  const avatarLabel = currentUser?.avatar || displayName.slice(0, 2).toUpperCase();

  return (
    <header className="flex items-center justify-between gap-4 border-b border-border bg-white px-4 py-4 lg:px-6">
      <div className="flex items-center gap-3">
        <Button variant="soft" size="sm" className="lg:hidden" onClick={onMenuClick}>
          <Menu className="h-4 w-4" />
        </Button>
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-ink">{title}</h1>
          {subtitle ? <p className="mt-1 text-sm text-body">{subtitle}</p> : null}
        </div>
      </div>
      <div className="hidden min-w-0 flex-1 items-center justify-center px-6 xl:flex">
        <div className="w-full max-w-xl">
          <Input placeholder="Search applications, opportunities..." icon={Search} />
        </div>
      </div>
      <div className="flex items-center gap-3">
        <Button variant="soft" size="sm" className="hidden sm:inline-flex">
          <Bell className="h-4 w-4" />
        </Button>
        <div className="flex items-center gap-3 rounded-2xl border border-border bg-slate-50 px-3 py-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-600 text-sm font-semibold text-white">
            {avatarLabel}
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-ink">{displayName}</p>
            <p className="text-xs text-body">{displayRole}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
