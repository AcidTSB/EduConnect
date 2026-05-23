import { ArrowRight, ClipboardList, FolderKanban, PlusCircle, TrendingUp } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { DashboardLayout } from '../../components/layout/DashboardLayout.jsx';
import { StatCard } from '../../components/dashboard/StatCard.jsx';
import { Card } from '../../components/common/Card.jsx';
import { Button } from '../../components/common/Button.jsx';
import { OpportunityStatusBadge } from '../../components/opportunity/OpportunityStatusBadge.jsx';
import { LoadingSkeleton } from '../../components/common/LoadingSkeleton.jsx';
import { EmptyState } from '../../components/common/EmptyState.jsx';
import { useToast } from '../../hooks/useToast.jsx';
import { getOpportunities } from '../../services/opportunityService.js';

export default function ProviderDashboardPage() {
  const [opportunities, setOpportunities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    let cancelled = false;

    async function loadDashboard() {
      setLoading(true);
      setError('');

      try {
        const data = await getOpportunities();
        if (!cancelled) setOpportunities(data);
      } catch (loadError) {
        if (!cancelled) {
          setError(loadError?.message || 'Unable to load provider dashboard');
          toast({ title: 'Dashboard failed to load', description: loadError?.message || 'Unable to load provider dashboard', variant: 'danger' });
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
    { label: 'Tổng cơ hội đã đăng', value: String(opportunities.length), icon: FolderKanban, delta: '+12% vs last month', tone: 'primary' },
    { label: 'Tổng lượt ứng tuyển', value: String(opportunities.reduce((sum, item) => sum + Number(item.applications || 0), 0)), icon: ClipboardList, delta: '+5% vs last month', tone: 'emerald' },
    { label: 'Cơ hội đang mở', value: String(opportunities.filter((item) => item.status === 'Open').length), icon: TrendingUp, delta: 'Stable', tone: 'cyan' },
    { label: 'Deadline sắp tới', value: String(opportunities.filter((item) => item.status === 'Open').length), icon: PlusCircle, delta: 'Needs action', tone: 'amber' },
  ];

  const recentOpportunities = useMemo(() => opportunities.slice(0, 4), [opportunities]);

  if (loading) {
    return (
      <DashboardLayout role="provider">
        <LoadingSkeleton rows={5} />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout role="provider">
      <div className="space-y-8">
        {error ? <EmptyState title="Cannot load provider dashboard" description={error} /> : null}
        <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((item) => (
            <StatCard key={item.label} {...item} />
          ))}
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.45fr_.75fr]">
          <Card className="p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Recent opportunities</p>
                <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-ink">Cơ hội gần đây</h2>
              </div>
              <Button as={Link} to="/provider/opportunities/new">Tạo cơ hội mới</Button>
            </div>
            <div className="mt-6 space-y-3">
              {recentOpportunities.map((item) => (
                <div key={item.id} className="flex items-center justify-between gap-4 rounded-2xl border border-border p-4">
                  <div>
                    <p className="font-semibold text-ink">{item.title}</p>
                    <p className="mt-1 text-sm text-body">{item.provider}</p>
                  </div>
                  <OpportunityStatusBadge status={item.status} />
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Quick action</p>
            <div className="mt-4 space-y-3">
              <Button className="w-full">Create New Program</Button>
              <Button variant="secondary" className="w-full">Invite Reviewers</Button>
            </div>
            <div className="mt-6 rounded-3xl bg-slate-50 p-5">
              <p className="text-sm font-semibold text-ink">Program health</p>
              <p className="mt-2 text-sm text-body">Target applications for the semester are on track.</p>
            </div>
          </Card>
        </section>
      </div>
    </DashboardLayout>
  );
}
