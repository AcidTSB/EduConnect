import { Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout.jsx';
import { Card } from '../../components/common/Card.jsx';
import { Input } from '../../components/common/Input.jsx';
import { Select } from '../../components/common/Select.jsx';
import { Button } from '../../components/common/Button.jsx';
import { Badge } from '../../components/common/Badge.jsx';
import { LoadingSkeleton } from '../../components/common/LoadingSkeleton.jsx';
import { EmptyState } from '../../components/common/EmptyState.jsx';
import { useToast } from '../../hooks/useToast.jsx';
import { listAdminOpportunities } from '../../services/adminService.js';
import { formatDate } from '../../utils/formatters.js';

export default function AdminOpportunitiesPage() {
  const [search, setSearch] = useState('');
  const [type, setType] = useState('All');
  const [status, setStatus] = useState('All');
  const [opportunityList, setOpportunityList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    let cancelled = false;

    async function loadOpportunities() {
      setLoading(true);
      setError('');

      try {
        const data = await listAdminOpportunities();
        if (!cancelled) setOpportunityList(data);
      } catch (loadError) {
        if (!cancelled) {
          setError(loadError?.message || 'Unable to load opportunities');
          toast({ title: 'Load failed', description: loadError?.message || 'Unable to load opportunities', variant: 'danger' });
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadOpportunities();
    return () => {
      cancelled = true;
    };
  }, [toast]);

  const opportunities = useMemo(
    () => opportunityList.filter((item) => (type === 'All' ? true : item.type === type) && (status === 'All' ? true : item.status === status) && [item.title, item.provider].join(' ').toLowerCase().includes(search.toLowerCase())),
    [opportunityList, search, status, type],
  );

  if (loading) {
    return (
      <DashboardLayout role="admin">
        <LoadingSkeleton rows={5} />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout role="admin">
      <div className="space-y-6">
        {error ? <EmptyState title="Cannot load opportunities" description={error} /> : null}
        <Card className="p-5">
          <div className="grid gap-4 md:grid-cols-[1fr_180px_180px] md:items-end">
            <Input label="Search" placeholder="Search title or provider..." icon={Search} value={search} onChange={(event) => setSearch(event.target.value)} />
            <Select label="Type" value={type} onChange={(event) => setType(event.target.value)}>
              {['All', 'Scholarship', 'Course', 'Exchange Program', 'Research Internship', 'Competition', 'Grant'].map((item) => (
                <option key={item}>{item}</option>
              ))}
            </Select>
            <Select label="Status" value={status} onChange={(event) => setStatus(event.target.value)}>
              {['All', 'Open', 'Draft', 'Closed'].map((item) => (
                <option key={item}>{item}</option>
              ))}
            </Select>
          </div>
        </Card>

        <Card className="overflow-hidden">
          <div className="hidden overflow-x-auto md:block">
            <table className="min-w-full divide-y divide-border text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-[0.2em] text-slate-500">
                <tr>
                  <th className="px-6 py-4">Title</th>
                  <th className="px-6 py-4">Provider</th>
                  <th className="px-6 py-4">Type</th>
                  <th className="px-6 py-4">Deadline</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Applications</th>
                  <th className="px-6 py-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border bg-white">
                {opportunities.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/70">
                    <td className="px-6 py-4 font-medium text-ink">{item.title}</td>
                    <td className="px-6 py-4 text-body">{item.provider}</td>
                    <td className="px-6 py-4"><Badge tone="primary">{item.type}</Badge></td>
                    <td className="px-6 py-4 text-body">{formatDate(item.deadline)}</td>
                    <td className="px-6 py-4"><Badge tone={item.status === 'Open' ? 'emerald' : item.status === 'Draft' ? 'slate' : 'rose'}>{item.status}</Badge></td>
                    <td className="px-6 py-4 text-body">{item.applications}</td>
                    <td className="px-6 py-4"><Button variant="secondary" size="sm">Review</Button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid gap-4 p-5 md:hidden">
            {opportunities.map((item) => (
              <div key={item.id} className="rounded-2xl border border-border p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-ink">{item.title}</p>
                    <p className="mt-1 text-sm text-body">{item.provider}</p>
                  </div>
                  <Badge tone={item.status === 'Open' ? 'emerald' : item.status === 'Draft' ? 'slate' : 'rose'}>{item.status}</Badge>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Badge tone="primary">{item.type}</Badge>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-body">{formatDate(item.deadline)}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
