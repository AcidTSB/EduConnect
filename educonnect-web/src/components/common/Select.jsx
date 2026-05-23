import { cn } from '../../utils/cn.js';

export function Select({ label, className, children, ...props }) {
  return (
    <label className="block">
      {label ? <span className="mb-2 block text-sm font-medium text-ink">{label}</span> : null}
      <select
        className={cn(
          'w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-ink shadow-sm outline-none transition-all focus:border-primary-300 focus:ring-4 focus:ring-primary-100',
          className,
        )}
        {...props}
      >
        {children}
      </select>
    </label>
  );
}
