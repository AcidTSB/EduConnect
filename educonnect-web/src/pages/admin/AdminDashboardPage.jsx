import { Activity, ClipboardList, Users, BookOpen, ShieldCheck } from 'lucide-react';
import { useEffect, useState } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout.jsx';
import { StatCard } from '../../components/dashboard/StatCard.jsx';
import { Card } from '../../components/common/Card.jsx';
import { Badge } from '../../components/common/Badge.jsx';
import { LoadingSkeleton } from '../../components/common/LoadingSkeleton.jsx';
import { EmptyState } from '../../components/common/EmptyState.jsx';
import { useToast } from '../../hooks/useToast.jsx';
import { listAdminUsers, listAdminOpportunities } from '../../services/adminService.js';

export default function AdminDashboardPage() {
  const [users, setUsers] = useState([]);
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
        const [userData, opportunityData] = await Promise.all([listAdminUsers(), listAdminOpportunities()]);
        if (!cancelled) {
          setUsers(userData);
          setOpportunities(opportunityData);
        }
      } catch (loadError) {
        if (!cancelled) {
          setError(loadError?.message || 'Unable to load admin dashboard');
          toast({ title: 'Load failed', description: loadError?.message || 'Unable to load admin dashboard', variant: 'danger' });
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
    { label: 'Total users', value: String(users.length), icon: Users, delta: '+12.5% vs last month', tone: 'primary' },
    { label: 'Students', value: String(users.filter((item) => item.role === 'student').length), icon: BookOpen, delta: 'Most active group', tone: 'emerald' },
    { label: 'Providers', value: String(users.filter((item) => item.role === 'provider').length), icon: Activity, delta: 'New partners this month', tone: 'cyan' },
    { label: 'Applications', value: String(opportunities.reduce((sum, item) => sum + Number(item.applications || 0), 0)), icon: ClipboardList, delta: '+18.4% vs last month', tone: 'amber' },
  ];

  if (loading) {
    return (
      <DashboardLayout role="admin">
        <LoadingSkeleton rows={5} />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout role="admin">
      <div className="space-y-8">
        {error ? <EmptyState title="Cannot load admin dashboard" description={error} /> : null}
        <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((item) => (
            <StatCard key={item.label} {...item} />
          ))}
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.2fr_.8fr]">
          <Card className="p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">System overview</p>
                <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-ink">Opportunity growth</h2>
              </div>
              <Badge tone="emerald">Healthy</Badge>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-4">
              {['Scholarship', 'Course', 'Exchange', 'Research'].map((item, index) => (
                <div key={item} className="rounded-3xl border border-border p-4">
                  <p className="text-sm font-medium text-body">{item}</p>
                  <div className="mt-4 h-32 rounded-2xl bg-[linear-gradient(180deg,rgba(79,70,229,.7),rgba(79,70,229,.2))]" style={{ height: `${90 + index * 22}px` }} />
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Recent logs</p>
            <div className="mt-5 space-y-4">
              {['New provider account created', 'Scholarship posted', 'Failed login attempt', 'System update completed'].map((item) => (
                <div key={item} className="rounded-2xl border border-border p-4">
                  <p className="font-medium text-ink">{item}</p>
                  <p className="mt-1 text-sm text-body">Admin log entry placeholder.</p>
                </div>
              ))}
            </div>
          </Card>
        </section>
      </div>
    </DashboardLayout>
  );
}
