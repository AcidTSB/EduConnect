import { cn } from '../../utils/cn.js';

const toneMap = {
  primary: 'bg-primary-50 text-primary-700 border-primary-100',
  emerald: 'bg-accent-50 text-accent-700 border-accent-100',
  cyan: 'bg-cyan-50 text-cyan-700 border-cyan-100',
  amber: 'bg-amber-50 text-amber-700 border-amber-100',
  rose: 'bg-rose-50 text-rose-700 border-rose-100',
  slate: 'bg-slate-100 text-slate-700 border-slate-200',
};

export function Badge({ children, tone = 'primary', className }) {
  return <span className={cn('inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium', toneMap[tone], className)}>{children}</span>;
}
