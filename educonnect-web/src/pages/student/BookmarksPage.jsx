import { BookmarkX, Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { DashboardLayout } from '../../components/layout/DashboardLayout.jsx';
import { Input } from '../../components/common/Input.jsx';
import { Card } from '../../components/common/Card.jsx';
import { EmptyState } from '../../components/common/EmptyState.jsx';
import { LoadingSkeleton } from '../../components/common/LoadingSkeleton.jsx';
import { OpportunityCard } from '../../components/opportunity/OpportunityCard.jsx';
import { useToast } from '../../hooks/useToast.jsx';
import { listMyBookmarks, unbookmarkOpportunity } from '../../services/bookmarkService.js';

export default function StudentBookmarksPage() {
  const [search, setSearch] = useState('');
  const [bookmarks, setBookmarks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    let cancelled = false;

    async function loadBookmarks() {
      setLoading(true);
      setError('');

      try {
        const data = await listMyBookmarks();
        if (!cancelled) setBookmarks(data);
      } catch (loadError) {
        if (!cancelled) {
          setError(loadError?.message || 'Unable to load bookmarks');
          toast({ title: 'Load failed', description: loadError?.message || 'Unable to load bookmarks', variant: 'danger' });
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadBookmarks();
    return () => {
      cancelled = true;
    };
  }, [toast]);

  const filteredBookmarks = useMemo(() => bookmarks.filter((item) => item.title.toLowerCase().includes(search.toLowerCase())), [bookmarks, search]);

  async function removeBookmark(id) {
    await unbookmarkOpportunity(id);
    setBookmarks((current) => current.filter((item) => String(item.id) !== String(id)));
    toast({ title: 'Removed from bookmarks' });
  }

  if (loading) {
    return (
      <DashboardLayout role="student">
        <LoadingSkeleton rows={4} />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout role="student">
      <div className="space-y-6">
        {error ? <EmptyState title="Cannot load bookmarks" description={error} /> : null}
        <Card className="p-5">
          <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
            <Input label="Search bookmarks" placeholder="Search saved opportunities..." icon={Search} value={search} onChange={(event) => setSearch(event.target.value)} />
            <p className="text-sm text-body">{filteredBookmarks.length} saved items</p>
          </div>
        </Card>

        {filteredBookmarks.length ? (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filteredBookmarks.map((item) => (
              <div key={item.id} className="space-y-3">
                <OpportunityCard opportunity={item} bookmarked />
                <button type="button" onClick={() => removeBookmark(item.id)} className="w-full rounded-2xl border border-border bg-white px-4 py-3 text-sm font-medium text-danger transition hover:bg-red-50">
                  Bỏ lưu
                </button>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState
            icon={BookmarkX}
            title="Bạn chưa lưu cơ hội nào"
            description="Bookmark cơ hội yêu thích để quay lại và so sánh sau."
            actionLabel="Khám phá cơ hội"
            onAction={() => window.location.assign('/opportunities')}
          />
        )}
      </div>
    </DashboardLayout>
  );
}
