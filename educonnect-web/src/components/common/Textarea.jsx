import { cn } from '../../utils/cn.js';

export function Textarea({ label, className, ...props }) {
  return (
    <label className="block">
      {label ? <span className="mb-2 block text-sm font-medium text-ink">{label}</span> : null}
      <textarea
        className={cn(
          'min-h-[140px] w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-ink shadow-sm outline-none transition-all placeholder:text-slate-400 focus:border-primary-300 focus:ring-4 focus:ring-primary-100',
          className,
        )}
        {...props}
      />
    </label>
  );
}
