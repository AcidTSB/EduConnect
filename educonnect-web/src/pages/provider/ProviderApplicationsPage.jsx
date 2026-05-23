import { Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { DashboardLayout } from '../../components/layout/DashboardLayout.jsx';
import { Card } from '../../components/common/Card.jsx';
import { Input } from '../../components/common/Input.jsx';
import { Button } from '../../components/common/Button.jsx';
import { Badge } from '../../components/common/Badge.jsx';
import { LoadingSkeleton } from '../../components/common/LoadingSkeleton.jsx';
import { EmptyState } from '../../components/common/EmptyState.jsx';
import { useToast } from '../../hooks/useToast.jsx';
import { listOpportunityApplications } from '../../services/applicationService.js';
import { formatDate } from '../../utils/formatters.js';

export default function ProviderApplicationsPage() {
  const { id } = useParams();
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
        const data = await listOpportunityApplications(id);
        if (!cancelled) setApplications(data);
      } catch (loadError) {
        if (!cancelled) {
          setError(loadError?.message || 'Unable to load applicants');
          toast({ title: 'Load failed', description: loadError?.message || 'Unable to load applicants', variant: 'danger' });
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadApplications();
    return () => {
      cancelled = true;
    };
  }, [id, toast]);

  const filteredApplications = useMemo(() => applications.filter((item) => [item.studentName, item.email].join(' ').toLowerCase().includes(search.toLowerCase())), [applications, search]);

  if (loading) {
    return (
      <DashboardLayout role="provider">
        <LoadingSkeleton rows={5} />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout role="provider">
      <div className="space-y-6">
        {error ? <EmptyState title="Cannot load applicants" description={error} /> : null}
        <Card className="p-5">
          <Input label="Search applicants" placeholder="Search by name or email..." icon={Search} value={search} onChange={(event) => setSearch(event.target.value)} />
        </Card>

        <Card className="overflow-hidden">
          <div className="hidden overflow-x-auto md:block">
            <table className="min-w-full divide-y divide-border text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-[0.2em] text-slate-500">
                <tr>
                  <th className="px-6 py-4">Applicant</th>
                  <th className="px-6 py-4">Education</th>
                  <th className="px-6 py-4">Applied date</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border bg-white">
                {filteredApplications.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/70">
                    <td className="px-6 py-4">
                      <p className="font-medium text-ink">{item.studentName}</p>
                      <p className="mt-1 text-xs text-body">{item.email}</p>
                    </td>
                    <td className="px-6 py-4 text-body">{item.major} · GPA {item.gpa}</td>
                    <td className="px-6 py-4 text-body">{formatDate(item.appliedAt)}</td>
                    <td className="px-6 py-4"><Badge tone={item.status === 'Accepted' ? 'emerald' : item.status === 'Rejected' ? 'rose' : 'amber'}>{item.status}</Badge></td>
                    <td className="px-6 py-4"><Button variant="secondary" size="sm">View profile</Button></td>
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
                    <p className="font-semibold text-ink">{item.studentName}</p>
                    <p className="mt-1 text-sm text-body">{item.email}</p>
                  </div>
                  <Badge tone={item.status === 'Accepted' ? 'emerald' : item.status === 'Rejected' ? 'rose' : 'amber'}>{item.status}</Badge>
                </div>
                <p className="mt-3 text-sm text-body">{item.major} · GPA {item.gpa}</p>
                <div className="mt-4 flex justify-end">
                  <Button variant="secondary" size="sm">View profile</Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
