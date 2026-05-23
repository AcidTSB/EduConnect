import { X } from 'lucide-react';
import { Sidebar } from './Sidebar.jsx';
import { Button } from '../common/Button.jsx';

export function MobileSidebar({ open, onClose, role, onLogout }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[80] bg-slate-950/40 lg:hidden">
      <div className="absolute inset-y-0 left-0 w-[86%] max-w-sm bg-white shadow-soft">
        <div className="flex items-center justify-end border-b border-border p-4">
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </div>
        <Sidebar role={role} onLogout={onLogout} onNavigate={onClose} />
      </div>
    </div>
  );
}
