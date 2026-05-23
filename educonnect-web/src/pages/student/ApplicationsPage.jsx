import { Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout.jsx';
import { Card } from '../../components/common/Card.jsx';
import { Input } from '../../components/common/Input.jsx';
import { Button } from '../../components/common/Button.jsx';
import { OpportunityStatusBadge } from '../../components/opportunity/OpportunityStatusBadge.jsx';
import { LoadingSkeleton } from '../../components/common/LoadingSkeleton.jsx';
import { EmptyState } from '../../components/common/EmptyState.jsx';
import { useToast } from '../../hooks/useToast.jsx';
import { listMyApplications } from '../../services/applicationService.js';
import { formatDate } from '../../utils/formatters.js';

const tabs = ['All', 'Pending', 'Reviewed', 'Accepted', 'Rejected'];

export default function StudentApplicationsPage() {
  const [status, setStatus] = useState('All');
  const [search, setSearch] = useState('');
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    let cancelled = false;

    async function loadApplications() {
      setLoading(true);
      setError('');

      try {
        const data = await listMyApplications();
        if (!cancelled) setApplications(data);
      } catch (loadError) {
        if (!cancelled) {
          setError(loadError?.message || 'Unable to load applications');
          toast({ title: 'Load failed', description: loadError?.message || 'Unable to load applications', variant: 'danger' });
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadApplications();
    return () => {
      cancelled = true;
    };
  }, [toast]);

  const filteredApplications = useMemo(() => applications.filter((item) => (status === 'All' ? true : item.status === status) && item.opportunityTitle.toLowerCase().includes(search.toLowerCase())), [applications, search, status]);

  if (loading) {
    return (
      <DashboardLayout role="student">
        <LoadingSkeleton rows={5} />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout role="student">
      <div className="space-y-6">
        {error ? <EmptyState title="Cannot load applications" description={error} /> : null}
        <Card className="p-5">
          <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
            <Input label="Search" placeholder="Search by opportunity title..." icon={Search} value={search} onChange={(event) => setSearch(event.target.value)} />
            <div className="flex flex-wrap gap-2">
              {tabs.map((item) => (
                <Button key={item} size="sm" variant={status === item ? 'primary' : 'soft'} onClick={() => setStatus(item)}>
                  {item}
                </Button>
              ))}
            </div>
          </div>
        </Card>

        <Card className="overflow-hidden">
          <div className="hidden overflow-x-auto md:block">
            <table className="min-w-full divide-y divide-border text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-[0.2em] text-slate-500">
                <tr>
                  <th className="px-6 py-4">Opportunity</th>
                  <th className="px-6 py-4">Provider</th>
                  <th className="px-6 py-4">Applied date</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border bg-white">
                {filteredApplications.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/70">
                    <td className="px-6 py-4 font-medium text-ink">{item.opportunityTitle}</td>
                    <td className="px-6 py-4 text-body">{item.provider}</td>
                    <td className="px-6 py-4 text-body">{formatDate(item.appliedAt)}</td>
                    <td className="px-6 py-4"><OpportunityStatusBadge status={item.status} /></td>
                    <td className="px-6 py-4"><Button variant="secondary" size="sm">View detail</Button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid gap-4 p-5 md:hidden">
            {filteredApplications.map((item) => (
              <div key={item.id} className="rounded-2xl border border-border p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-ink">{item.opportunityTitle}</p>
                    <p className="mt-1 text-sm text-body">{item.provider}</p>
                  </div>
                  <OpportunityStatusBadge status={item.status} />
                </div>
                <p className="mt-3 text-sm text-body">Applied {formatDate(item.appliedAt)}</p>
                <div className="mt-4 flex justify-end">
                  <Button variant="secondary" size="sm">View detail</Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
