import { Bookmark, BookmarkCheck, CalendarDays, MapPin, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Card } from '../common/Card.jsx';
import { Button } from '../common/Button.jsx';
import { OpportunityTypeBadge } from './OpportunityTypeBadge.jsx';
import { formatDate, deadlineLabel, isPastDeadline } from '../../utils/formatters.js';
import { Badge } from '../common/Badge.jsx';

export function OpportunityCard({ opportunity, bookmarked = false, onToggleBookmark, showDescription = true }) {
  const expired = isPastDeadline(opportunity.deadline);

  return (
    <Card className="group overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:shadow-soft">
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <OpportunityTypeBadge type={opportunity.type} />
          <button
            type="button"
            onClick={() => onToggleBookmark?.(opportunity.id)}
            className="rounded-full p-2 text-slate-400 transition hover:bg-primary-50 hover:text-primary-600"
            aria-label="bookmark opportunity"
          >
            {bookmarked ? <BookmarkCheck className="h-5 w-5 fill-current" /> : <Bookmark className="h-5 w-5" />}
          </button>
        </div>

        <Link to={`/opportunities/${opportunity.id}`} className="mt-4 block">
          <h3 className="line-clamp-2 text-lg font-semibold leading-7 text-ink group-hover:text-primary-700">{opportunity.title}</h3>
        </Link>

        <p className="mt-1 text-sm font-medium text-body">{opportunity.provider}</p>
        {showDescription ? <p className="line-clamp-3 mt-3 text-sm leading-6 text-body">{opportunity.description}</p> : null}

        <div className="mt-4 flex flex-wrap gap-2">
          {opportunity.skills.slice(0, 3).map((skill) => (
            <Badge key={skill} tone="slate">
              {skill}
            </Badge>
          ))}
        </div>

        <div className="mt-5 space-y-2 border-t border-border pt-4 text-sm text-body">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-slate-400" />
            <span>{opportunity.isOnline ? 'Online' : opportunity.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <CalendarDays className="h-4 w-4 text-slate-400" />
            <span>
              {formatDate(opportunity.deadline)} · {expired ? 'Deadline passed' : deadlineLabel(opportunity.deadline)}
            </span>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between gap-3">
          <Button as={Link} to={`/opportunities/${opportunity.id}`} variant="secondary" className="w-full">
            Xem chi tiết <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
