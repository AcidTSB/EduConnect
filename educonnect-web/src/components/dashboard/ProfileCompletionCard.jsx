import { Card } from '../common/Card.jsx';
import { Button } from '../common/Button.jsx';

export function ProfileCompletionCard({ progress, items = [] }) {
  return (
    <Card className="p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">Profile Completion</p>
          <h3 className="mt-2 text-xl font-semibold text-ink">{progress}% Complete</h3>
        </div>
        <div className="text-3xl font-extrabold text-primary-600">{progress}%</div>
      </div>
      <div className="mt-4 h-2 rounded-full bg-slate-200">
        <div className="h-2 rounded-full bg-primary-600" style={{ width: `${progress}%` }} />
      </div>
      <div className="mt-5 space-y-3">
        {items.map((item) => (
          <div key={item.title} className="flex items-center justify-between rounded-2xl border border-border px-4 py-3">
            <div>
              <p className="text-sm font-medium text-ink">{item.title}</p>
              <p className="text-xs text-body">{item.hint}</p>
            </div>
            <span className="text-xs font-semibold text-accent-600">+{item.reward}</span>
          </div>
        ))}
      </div>
      <Button variant="secondary" className="mt-5 w-full">
        Hoàn thiện hồ sơ
      </Button>
    </Card>
  );
}
