import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import { createPortal } from 'react-dom';
import { cn } from '../utils/cn.js';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  function toast({ title, description, variant = 'default' }) {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts((current) => [...current, { id, title, description, variant }]);
    window.setTimeout(() => {
      setToasts((current) => current.filter((item) => item.id !== id));
    }, 3200);
  }

  const value = useMemo(() => ({ toast }), []);

  useEffect(() => {
    return () => setToasts([]);
  }, []);

  return (
    <ToastContext.Provider value={value}>
      {children}
      {createPortal(
        <div className="pointer-events-none fixed right-4 top-4 z-[100] flex w-full max-w-sm flex-col gap-3">
          {toasts.map((item) => (
            <div
              key={item.id}
              className={cn(
                'pointer-events-auto rounded-2xl border bg-white p-4 shadow-soft transition-all',
                item.variant === 'danger' ? 'border-danger/20' : 'border-border',
              )}
            >
              <div className="flex items-start gap-3">
                <div
                  className={cn(
                    'mt-0.5 rounded-full p-1.5',
                    item.variant === 'danger' ? 'bg-danger/10 text-danger' : 'bg-accent-100 text-accent-600',
                  )}
                >
                  {item.variant === 'danger' ? <XCircle className="h-4 w-4" /> : <CheckCircle2 className="h-4 w-4" />}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-ink">{item.title}</p>
                  {item.description ? <p className="mt-1 text-sm text-body">{item.description}</p> : null}
                </div>
              </div>
            </div>
          ))}
        </div>,
        document.body,
      )}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within ToastProvider');
  }
  return context;
}
