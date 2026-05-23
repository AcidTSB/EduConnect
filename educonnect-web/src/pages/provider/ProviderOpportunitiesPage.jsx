import { Search, Trash2, Edit3, Eye, Filter } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { DashboardLayout } from '../../components/layout/DashboardLayout.jsx';
import { Card } from '../../components/common/Card.jsx';
import { Button } from '../../components/common/Button.jsx';
import { Input } from '../../components/common/Input.jsx';
import { Select } from '../../components/common/Select.jsx';
import { OpportunityStatusBadge } from '../../components/opportunity/OpportunityStatusBadge.jsx';
import { OpportunityTypeBadge } from '../../components/opportunity/OpportunityTypeBadge.jsx';
import { LoadingSkeleton } from '../../components/common/LoadingSkeleton.jsx';
import { EmptyState } from '../../components/common/EmptyState.jsx';
import { useToast } from '../../hooks/useToast.jsx';
import { deleteOpportunity, getOpportunities } from '../../services/opportunityService.js';
import { formatDate } from '../../utils/formatters.js';

export default function ProviderOpportunitiesPage() {
  const [search, setSearch] = useState('');
  const [type, setType] = useState('All');
  const [opportunities, setOpportunities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    let cancelled = false;

    async function loadOpportunities() {
      setLoading(true);
      setError('');

      try {
        const data = await getOpportunities();
        if (!cancelled) setOpportunities(data);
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

  const filteredOpportunities = useMemo(() => opportunities.filter((item) => (type === 'All' ? true : item.type === type) && item.title.toLowerCase().includes(search.toLowerCase())), [opportunities, search, type]);

  async function handleDelete(id) {
    await deleteOpportunity(id);
    setOpportunities((current) => current.filter((item) => String(item.id) !== String(id)));
    toast({ title: 'Opportunity deleted' });
  }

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
        {error ? <EmptyState title="Cannot load opportunities" description={error} /> : null}
        <Card className="p-5">
          <div className="grid gap-4 md:grid-cols-[1fr_180px_auto] md:items-end">
            <Input label="Search" placeholder="Search titles or providers..." icon={Search} value={search} onChange={(event) => setSearch(event.target.value)} />
            <Select label="Type" value={type} onChange={(event) => setType(event.target.value)}>
              {['All', 'Scholarship', 'Course', 'Exchange Program', 'Research Internship', 'Competition', 'Grant'].map((item) => (
                <option key={item}>{item}</option>
              ))}
            </Select>
            <Button as={Link} to="/provider/opportunities/new">+ New Opportunity</Button>
          </div>
        </Card>

        <Card className="overflow-hidden">
          <div className="hidden overflow-x-auto md:block">
            <table className="min-w-full divide-y divide-border text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-[0.2em] text-slate-500">
                <tr>
                  <th className="px-6 py-4">Title</th>
                  <th className="px-6 py-4">Type</th>
                  <th className="px-6 py-4">Deadline</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Applications</th>
                  <th className="px-6 py-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border bg-white">
                {filteredOpportunities.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/70">
                    <td className="px-6 py-4">
                      <p className="max-w-sm truncate font-medium text-ink">{item.title}</p>
                      <p className="mt-1 text-xs text-body">{item.provider}</p>
                    </td>
                    <td className="px-6 py-4"><OpportunityTypeBadge type={item.type} /></td>
                    <td className="px-6 py-4 text-body">{formatDate(item.deadline)}</td>
                    <td className="px-6 py-4"><OpportunityStatusBadge status={item.status} /></td>
                    <td className="px-6 py-4 text-body">{item.applications}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Button as={Link} to={`/opportunities/${item.id}`} variant="soft" size="sm"><Eye className="h-4 w-4" /></Button>
                        <Button as={Link} to={`/provider/opportunities/${item.id}/edit`} variant="secondary" size="sm"><Edit3 className="h-4 w-4" /></Button>
                        <Button variant="danger" size="sm" onClick={() => handleDelete(item.id)}><Trash2 className="h-4 w-4" /></Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid gap-4 p-5 md:hidden">
            {filteredOpportunities.map((item) => (
              <div key={item.id} className="rounded-2xl border border-border p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-ink">{item.title}</p>
                    <p className="mt-1 text-sm text-body">{item.provider}</p>
                  </div>
                  <OpportunityStatusBadge status={item.status} />
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <OpportunityTypeBadge type={item.type} />
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-body">{formatDate(item.deadline)}</span>
                </div>
                <div className="mt-4 flex gap-2">
                  <Button as={Link} to={`/opportunities/${item.id}`} variant="soft" size="sm" className="flex-1"><Eye className="h-4 w-4" /> View</Button>
                  <Button as={Link} to={`/provider/opportunities/${item.id}/edit`} variant="secondary" size="sm" className="flex-1"><Edit3 className="h-4 w-4" /> Edit</Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
