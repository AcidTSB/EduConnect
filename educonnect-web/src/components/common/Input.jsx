import { cn } from '../../utils/cn.js';

export function Input({ label, helperText, className, error, icon: Icon, ...props }) {
  return (
    <label className="block">
      {label ? <span className="mb-2 block text-sm font-medium text-ink">{label}</span> : null}
      <div className="relative">
        {Icon ? <Icon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /> : null}
        <input
          className={cn(
            'w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-ink shadow-sm outline-none transition-all placeholder:text-slate-400 focus:border-primary-300 focus:ring-4 focus:ring-primary-100',
            Icon && 'pl-10',
            error && 'border-danger focus:border-danger focus:ring-danger/10',
            className,
          )}
          {...props}
        />
      </div>
      {helperText ? <p className={cn('mt-2 text-xs', error ? 'text-danger' : 'text-slate-500')}>{helperText}</p> : null}
    </label>
  );
}
