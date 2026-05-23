import { BookMarked, CalendarDays, ClipboardList, Sparkles } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout.jsx';
import { StatCard } from '../../components/dashboard/StatCard.jsx';
import { ProfileCompletionCard } from '../../components/dashboard/ProfileCompletionCard.jsx';
import { OpportunityCard } from '../../components/opportunity/OpportunityCard.jsx';
import { Card } from '../../components/common/Card.jsx';
import { LoadingSkeleton } from '../../components/common/LoadingSkeleton.jsx';
import { EmptyState } from '../../components/common/EmptyState.jsx';
import { useToast } from '../../hooks/useToast.jsx';
import { getOpportunities } from '../../services/opportunityService.js';
import { listMyBookmarks } from '../../services/bookmarkService.js';
import { listMyApplications } from '../../services/applicationService.js';

export default function StudentDashboardPage() {
  const [opportunities, setOpportunities] = useState([]);
  const [bookmarks, setBookmarks] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    let cancelled = false;

    async function loadDashboard() {
      setLoading(true);
      setError('');

      try {
        const [opportunityData, bookmarkData, applicationData] = await Promise.all([
          getOpportunities(),
          listMyBookmarks(),
          listMyApplications(),
        ]);

        if (!cancelled) {
          setOpportunities(opportunityData);
          setBookmarks(bookmarkData);
          setApplications(applicationData);
        }
      } catch (loadError) {
        if (!cancelled) {
          setError(loadError?.message || 'Unable to load dashboard');
          toast({ title: 'Dashboard failed to load', description: loadError?.message || 'Unable to load dashboard', variant: 'danger' });
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadDashboard();
    return () => {
      cancelled = true;
    };
  }, [toast]);

  const stats = [
    { label: 'Cơ hội đã lưu', value: String(bookmarks.length), icon: BookMarked, delta: '+3 this week', tone: 'primary' },
    { label: 'Cơ hội đã ứng tuyển', value: String(applications.length), icon: ClipboardList, delta: '2 in review', tone: 'emerald' },
    { label: 'Cơ hội phù hợp', value: String(Math.min(8, opportunities.length)), icon: Sparkles, delta: 'Based on profile', tone: 'cyan' },
    { label: 'Deadline sắp tới', value: String(opportunities.filter((item) => new Date(item.deadline) >= new Date()).length), icon: CalendarDays, delta: 'Next 7 days', tone: 'amber' },
  ];

  const suggestions = useMemo(() => opportunities.slice(0, 4), [opportunities]);

  if (loading) {
    return (
      <DashboardLayout role="student">
        <LoadingSkeleton rows={5} />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout role="student">
      <div className="space-y-8">
        {error ? <EmptyState title="Dashboard unavailable" description={error} /> : null}
        <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((item) => (
            <StatCard key={item.label} {...item} />
          ))}
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.45fr_.75fr]">
          <Card className="p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Recommended for you</p>
                <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-ink">Cơ hội gợi ý cho bạn</h2>
              </div>
            </div>
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {suggestions.length ? suggestions.map((opportunity) => <OpportunityCard key={opportunity.id} opportunity={opportunity} />) : <EmptyState title="No suggestions yet" description="Hãy tiếp tục hoàn thiện hồ sơ để nhận nhiều đề xuất hơn." />}
            </div>
          </Card>

          <ProfileCompletionCard
            progress={70}
            items={[
              { title: 'Add core skills', hint: 'Improve recommendation quality', reward: '15%' },
              { title: 'Verify GPA', hint: 'Unlock scholarship signals', reward: '15%' },
              { title: 'Add major', hint: 'Better matching', reward: '10%' },
            ]}
          />
        </section>
      </div>
    </DashboardLayout>
  );
}
