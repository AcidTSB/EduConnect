import { cn } from '../../utils/cn.js';

const variants = {
  primary: 'bg-primary-600 text-white hover:bg-primary-700 shadow-glow',
  secondary: 'bg-primary-50 text-primary-700 hover:bg-primary-100 border border-primary-100',
  soft: 'bg-slate-100 text-slate-700 hover:bg-slate-200',
  ghost: 'bg-transparent text-slate-700 hover:bg-slate-100',
  danger: 'bg-danger text-white hover:bg-red-600',
};

const sizes = {
  sm: 'h-9 px-3 text-sm',
  md: 'h-11 px-4 text-sm',
  lg: 'h-12 px-5 text-base',
};

export function Button({ as: Component = 'button', variant = 'primary', size = 'md', className, children, ...props }) {
  return (
    <Component
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary-300 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
