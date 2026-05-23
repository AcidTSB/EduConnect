import { Card } from '../common/Card.jsx';

export function StatCard({ label, value, icon: Icon, delta, tone = 'primary' }) {
  const toneClasses = {
    primary: 'bg-primary-50 text-primary-700',
    emerald: 'bg-accent-50 text-accent-700',
    cyan: 'bg-cyan-50 text-cyan-700',
    amber: 'bg-amber-50 text-amber-700',
    rose: 'bg-rose-50 text-rose-700',
  };

  return (
    <Card className="p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-soft">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-body">{label}</p>
          <p className="mt-3 text-3xl font-extrabold tracking-tight text-ink">{value}</p>
          {delta ? <p className="mt-3 text-sm text-accent-600">{delta}</p> : null}
        </div>
        <div className={`rounded-2xl p-3 ${toneClasses[tone]}`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </Card>
  );
}
