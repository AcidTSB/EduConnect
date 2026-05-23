import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { Button } from './Button.jsx';
import { cn } from '../../utils/cn.js';

export function Modal({ open, onClose, title, description, children, className }) {
  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 z-[90] flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-sm">
      <div className={cn('relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white shadow-soft', className)}>
        <div className="flex items-start justify-between border-b border-border px-5 py-4">
          <div>
            {title ? <h3 className="text-lg font-semibold text-ink">{title}</h3> : null}
            {description ? <p className="mt-1 text-sm text-body">{description}</p> : null}
          </div>
          <Button variant="ghost" size="sm" onClick={onClose} className="px-2">
            <X className="h-4 w-4" />
          </Button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>,
    document.body,
  );
}
