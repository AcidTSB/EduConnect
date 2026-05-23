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
import { listAdminUsers } from '../../services/adminService.js';
import { formatDate } from '../../utils/formatters.js';

export default function AdminUsersPage() {
  const [search, setSearch] = useState('');
  const [role, setRole] = useState('All');
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    let cancelled = false;

    async function loadUsers() {
      setLoading(true);
      setError('');

      try {
        const data = await listAdminUsers();
        if (!cancelled) setUsers(data);
      } catch (loadError) {
        if (!cancelled) {
          setError(loadError?.message || 'Unable to load users');
          toast({ title: 'Load failed', description: loadError?.message || 'Unable to load users', variant: 'danger' });
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadUsers();
    return () => {
      cancelled = true;
    };
  }, [toast]);

  const filteredUsers = useMemo(() => users.filter((item) => (role === 'All' ? true : item.role === role) && [item.name, item.email].join(' ').toLowerCase().includes(search.toLowerCase())), [role, search, users]);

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
        {error ? <EmptyState title="Cannot load users" description={error} /> : null}
        <Card className="p-5">
          <div className="grid gap-4 md:grid-cols-[1fr_180px_auto] md:items-end">
            <Input label="Search" placeholder="Search by name or email..." icon={Search} value={search} onChange={(event) => setSearch(event.target.value)} />
            <Select label="Role" value={role} onChange={(event) => setRole(event.target.value)}>
              {['All', 'student', 'provider', 'admin'].map((item) => (
                <option key={item}>{item}</option>
              ))}
            </Select>
            <Button>Invite User</Button>
          </div>
        </Card>

        <Card className="overflow-hidden">
          <div className="hidden overflow-x-auto md:block">
            <table className="min-w-full divide-y divide-border text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-[0.2em] text-slate-500">
                <tr>
                  <th className="px-6 py-4">Name</th>
                  <th className="px-6 py-4">Email</th>
                  <th className="px-6 py-4">Role</th>
                  <th className="px-6 py-4">Created at</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border bg-white">
                {filteredUsers.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/70">
                    <td className="px-6 py-4 font-medium text-ink">{item.name}</td>
                    <td className="px-6 py-4 text-body">{item.email}</td>
                    <td className="px-6 py-4"><Badge tone="primary">{item.role}</Badge></td>
                    <td className="px-6 py-4 text-body">{formatDate(item.createdAt)}</td>
                    <td className="px-6 py-4"><Badge tone={item.status === 'Active' ? 'emerald' : 'rose'}>{item.status}</Badge></td>
                    <td className="px-6 py-4"><Button variant="secondary" size="sm">Manage</Button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid gap-4 p-5 md:hidden">
            {filteredUsers.map((item) => (
              <div key={item.id} className="rounded-2xl border border-border p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-ink">{item.name}</p>
                    <p className="mt-1 text-sm text-body">{item.email}</p>
                  </div>
                  <Badge tone={item.status === 'Active' ? 'emerald' : 'rose'}>{item.status}</Badge>
                </div>
                <div className="mt-3 flex items-center gap-2">
                  <Badge tone="primary">{item.role}</Badge>
                  <span className="text-xs text-body">{formatDate(item.createdAt)}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
