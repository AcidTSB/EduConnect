import { Bookmark, CheckCircle2, ExternalLink, CalendarDays, ChevronRight, FileText, BookText } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { PublicLayout } from '../../components/layout/PublicLayout.jsx';
import { Card } from '../../components/common/Card.jsx';
import { Button } from '../../components/common/Button.jsx';
import { Badge } from '../../components/common/Badge.jsx';
import { ConfirmDialog } from '../../components/common/ConfirmDialog.jsx';
import { LoadingSkeleton } from '../../components/common/LoadingSkeleton.jsx';
import { EmptyState } from '../../components/common/EmptyState.jsx';
import { OpportunityTypeBadge } from '../../components/opportunity/OpportunityTypeBadge.jsx';
import { OpportunityStatusBadge } from '../../components/opportunity/OpportunityStatusBadge.jsx';
import { deadlineLabel, formatDate, isPastDeadline } from '../../utils/formatters.js';
import { getOpportunityById, getOpportunities } from '../../services/opportunityService.js';
import { bookmarkOpportunity, unbookmarkOpportunity, isBookmarkedByMe } from '../../services/bookmarkService.js';
import { useToast } from '../../hooks/useToast.jsx';

export default function OpportunityDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [opportunity, setOpportunity] = useState(null);
  const [similarOpportunities, setSimilarOpportunities] = useState([]);
  const [bookmarked, setBookmarked] = useState(false);
  const [applyOpen, setApplyOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    let cancelled = false;

    async function loadOpportunity() {
      setLoading(true);
      setError('');

      try {
        const detail = await getOpportunityById(id);
        const [bookmarkedStatus, similar] = await Promise.all([isBookmarkedByMe(id), getOpportunities({ type: detail.type })]);
        if (!cancelled) {
          setOpportunity(detail);
          setBookmarked(Boolean(bookmarkedStatus));
          setSimilarOpportunities(similar.filter((item) => String(item.id) !== String(detail.id)).slice(0, 3));
        }
      } catch (loadError) {
        if (!cancelled) {
          setError(loadError?.message || 'Unable to load opportunity');
          toast({ title: 'Load failed', description: loadError?.message || 'Unable to load opportunity', variant: 'danger' });
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadOpportunity();
    return () => {
      cancelled = true;
    };
  }, [id, toast]);

  if (loading) {
    return (
      <PublicLayout compact>
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <LoadingSkeleton rows={5} />
        </div>
      </PublicLayout>
    );
  }

  if (error || !opportunity) {
    return (
      <PublicLayout compact>
        <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
          <EmptyState title="Không tải được chi tiết cơ hội" description={error || 'Opportunity not found'} actionLabel="Back to opportunities" onAction={() => navigate('/opportunities')} />
        </div>
      </PublicLayout>
    );
  }

  const expired = isPastDeadline(opportunity.deadline);

  return (
    <PublicLayout compact>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center gap-2 text-sm text-body">
          <Link to="/" className="hover:text-primary-700">Home</Link>
          <ChevronRight className="h-4 w-4 text-slate-400" />
          <Link to="/opportunities" className="hover:text-primary-700">Opportunities</Link>
          <ChevronRight className="h-4 w-4 text-slate-400" />
          <span className="font-medium text-ink">{opportunity.title}</span>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.45fr_.75fr]">
          <Card className="p-6 lg:p-8">
            <div className="flex flex-wrap items-center gap-3">
              <OpportunityTypeBadge type={opportunity.type} />
              <OpportunityStatusBadge status={opportunity.status} />
            </div>
            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-ink">{opportunity.title}</h1>
            <p className="mt-3 text-lg font-medium text-body">{opportunity.provider}</p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Deadline</p>
                <p className="mt-2 text-lg font-semibold text-ink">{formatDate(opportunity.deadline)}</p>
                <p className="mt-1 text-sm text-body">{expired ? 'Deadline đã qua' : deadlineLabel(opportunity.deadline)}</p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Location</p>
                <p className="mt-2 text-lg font-semibold text-ink">{opportunity.isOnline ? 'Online' : opportunity.location}</p>
                <p className="mt-1 text-sm text-body">{opportunity.major}</p>
              </div>
            </div>

            <div className="mt-8 space-y-4">
              <div>
                <h2 className="text-xl font-semibold text-ink">About this opportunity</h2>
                <p className="mt-3 text-sm leading-7 text-body">{opportunity.description}</p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-ink">Required skills</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {opportunity.skills.map((skill) => (
                    <Badge key={skill} tone="slate">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>

              <Card className="bg-slate-50 p-5">
                <h3 className="flex items-center gap-2 text-lg font-semibold text-ink">
                  <FileText className="h-4 w-4 text-primary-600" /> Application requirements
                </h3>
                <ul className="mt-4 grid gap-3 text-sm leading-6 text-body">
                  <li>• Statement of purpose or motivation letter</li>
                  <li>• Academic transcript PDF</li>
                  <li>• Resume / CV with relevant experience</li>
                  <li>• Demo route only - no backend submission yet</li>
                </ul>
              </Card>

              <Card className="p-5">
                <h3 className="flex items-center gap-2 text-lg font-semibold text-ink">
                  <BookText className="h-4 w-4 text-primary-600" /> Quick info
                </h3>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {[
                    ['Type', opportunity.type],
                    ['Provider', opportunity.provider],
                    ['Applications', `${opportunity.applications}`],
                    ['Mode', opportunity.isOnline ? 'Online' : 'Offline'],
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-2xl border border-border bg-white p-4">
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{label}</p>
                      <p className="mt-2 text-sm font-semibold text-ink">{value}</p>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </Card>

          <aside className="space-y-4 lg:sticky lg:top-24 lg:h-fit">
            <Card className="p-5">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Application deadline</p>
              <p className="mt-3 text-3xl font-extrabold text-ink">{expired ? 'Closed' : deadlineLabel(opportunity.deadline)}</p>
              <p className="mt-2 text-sm text-body">{formatDate(opportunity.deadline)}</p>
              <div className="mt-5 flex flex-col gap-3">
                <Button disabled={expired} onClick={() => setApplyOpen(true)}>
                  <CheckCircle2 className="h-4 w-4" /> Ứng tuyển ngay
                </Button>
                <Button
                  variant="secondary"
                  onClick={async () => {
                    if (bookmarked) {
                      await unbookmarkOpportunity(opportunity.id);
                      setBookmarked(false);
                      toast({ title: 'Removed from bookmarks' });
                    } else {
                      await bookmarkOpportunity(opportunity.id);
                      setBookmarked(true);
                      toast({ title: 'Saved to bookmarks' });
                    }
                  }}
                >
                  <Bookmark className="h-4 w-4" /> {bookmarked ? 'Bỏ lưu' : 'Lưu cơ hội'}
                </Button>
                {expired ? (
                  <Button variant="soft" disabled>
                    <ExternalLink className="h-4 w-4" /> Mở link ứng tuyển
                  </Button>
                ) : (
                  <Button variant="soft" as="a" href={opportunity.applicationUrl} target="_blank" rel="noreferrer">
                    <ExternalLink className="h-4 w-4" /> Mở link ứng tuyển
                  </Button>
                )}
              </div>
            </Card>

            <Card className="p-5">
              <p className="text-sm font-semibold text-ink">Similar opportunities</p>
              <div className="mt-4 space-y-3">
                {similarOpportunities.map((item) => (
                  <Link key={item.id} to={`/opportunities/${item.id}`} className="block rounded-2xl border border-border p-4 transition hover:border-primary-200 hover:bg-primary-50">
                    <p className="text-sm font-medium text-ink line-clamp-2">{item.title}</p>
                    <p className="mt-1 text-xs text-body">{item.provider}</p>
                  </Link>
                ))}
              </div>
            </Card>
          </aside>
        </div>
      </div>

      <ConfirmDialog
        open={applyOpen}
        title="Xác nhận ứng tuyển"
        description="Ứng dụng chỉ mô phỏng UI. Trong giai đoạn sau có thể kết nối backend thật."
        confirmLabel="Submit application"
        onCancel={() => setApplyOpen(false)}
        onConfirm={() => {
          setApplyOpen(false);
          navigate('/student/applications');
        }}
      />
    </PublicLayout>
  );
}
