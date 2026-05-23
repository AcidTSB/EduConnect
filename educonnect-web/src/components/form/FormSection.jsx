import { Card } from '../common/Card.jsx';

export function FormSection({ title, description, children, icon: Icon }) {
  return (
    <Card className="p-5">
      <div className="flex items-start gap-3">
        {Icon ? (
          <div className="rounded-2xl bg-primary-50 p-3 text-primary-600">
            <Icon className="h-5 w-5" />
          </div>
        ) : null}
        <div>
          <h3 className="text-lg font-semibold text-ink">{title}</h3>
          {description ? <p className="mt-1 text-sm leading-6 text-body">{description}</p> : null}
        </div>
      </div>
      <div className="mt-5">{children}</div>
    </Card>
  );
}
