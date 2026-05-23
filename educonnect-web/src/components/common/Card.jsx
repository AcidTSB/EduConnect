import { cn } from '../../utils/cn.js';

export function Card({ className, children }) {
  return <div className={cn('rounded-3xl border border-border bg-white shadow-card', className)}>{children}</div>;
}
