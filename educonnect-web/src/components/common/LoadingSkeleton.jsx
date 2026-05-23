export function LoadingSkeleton({ rows = 4, className = '' }) {
  return (
    <div className={`animate-pulse space-y-4 rounded-3xl border border-border bg-white p-5 shadow-card ${className}`}>
      <div className="flex items-center justify-between gap-4">
        <div className="h-5 w-40 rounded-full bg-slate-200" />
        <div className="h-8 w-20 rounded-full bg-slate-200" />
      </div>
      {Array.from({ length: rows }).map((_, index) => (
        <div key={index} className="space-y-2 rounded-2xl border border-slate-100 p-4">
          <div className="h-4 w-3/5 rounded-full bg-slate-200" />
          <div className="h-3 w-4/5 rounded-full bg-slate-100" />
        </div>
      ))}
    </div>
  );
}
