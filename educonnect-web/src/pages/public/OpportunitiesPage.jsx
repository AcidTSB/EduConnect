import { Filter, Search, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PublicLayout } from '../../components/layout/PublicLayout.jsx';
import { Card } from '../../components/common/Card.jsx';
import { Button } from '../../components/common/Button.jsx';
import { OpportunityCard } from '../../components/opportunity/OpportunityCard.jsx';
import { OpportunityFilter } from '../../components/opportunity/OpportunityFilter.jsx';
import { Pagination } from '../../components/common/Pagination.jsx';
import { Modal } from '../../components/common/Modal.jsx';
import { Input } from '../../components/common/Input.jsx';
import { EmptyState } from '../../components/common/EmptyState.jsx';
import { LoadingSkeleton } from '../../components/common/LoadingSkeleton.jsx';
import { useToast } from '../../hooks/useToast.jsx';
import { bookmarkOpportunity, unbookmarkOpportunity, listMyBookmarks } from '../../services/bookmarkService.js';
import { getOpportunities } from '../../services/opportunityService.js';

const initialFilters = {
  keyword: '',
  type: 'All',
  major: 'All',
  mode: 'All',
  deadline: '',
  skills: '',
};

export default function OpportunitiesPage() {
  const [filters, setFilters] = useState(initialFilters);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [bookmarks, setBookmarks] = useState([]);
  const [opportunities, setOpportunities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    let cancelled = false;

    async function loadData() {
      setLoading(true);
      setError('');

      try {
        const [opportunityData, bookmarkData] = await Promise.all([
          getOpportunities(filters),
          listMyBookmarks(),
        ]);

        if (!cancelled) {
          setOpportunities(opportunityData);
          setBookmarks(bookmarkData.map((item) => item.id));
        }
      } catch (loadError) {
        if (!cancelled) {
          setError(loadError?.message || 'Unable to load opportunities');
          toast({ title: 'Load failed', description: loadError?.message || 'Unable to load opportunities', variant: 'danger' });
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadData();
    return () => {
      cancelled = true;
    };
  }, [filters, toast]);

  const totalPages = Math.max(1, Math.ceil(opportunities.length / 6));
  const visible = opportunities.slice((page - 1) * 6, page * 6);

  function updateFilters(patch) {
    setFilters((current) => ({ ...current, ...patch }));
    setPage(1);
  }

  function resetFilters() {
    setFilters(initialFilters);
    setPage(1);
  }

  async function toggleBookmark(id) {
    const bookmarked = bookmarks.includes(id);
    try {
      if (bookmarked) {
        await unbookmarkOpportunity(id);
        setBookmarks((current) => current.filter((item) => item !== id));
        toast({ title: 'Removed from bookmarks' });
      } else {
        await bookmarkOpportunity(id);
        setBookmarks((current) => [...current, id]);
        toast({ title: 'Saved to bookmarks' });
      }
    } catch (toggleError) {
      toast({ title: 'Bookmark update failed', description: toggleError?.message || 'Please try again', variant: 'danger' });
    }
  }

  return (
    <PublicLayout compact>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
          <div className="space-y-6 lg:sticky lg:top-24 lg:h-fit">
            <div className="space-y-4">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary-600">Public Opportunities</p>
              <h1 className="text-4xl font-extrabold tracking-tight text-ink">Khám phá cơ hội học tập</h1>
              <p className="max-w-2xl text-base leading-7 text-body">
                Card layout, filter rõ ràng và trạng thái deadline nổi bật để duyệt cơ hội nhanh hơn.
              </p>
            </div>

            <div className="flex gap-3 lg:hidden">
              <Button variant="secondary" className="flex-1" onClick={() => setMobileFilterOpen(true)}>
                <Filter className="h-4 w-4" /> Bộ lọc
              </Button>
              <Button variant="soft" className="flex-1" onClick={resetFilters}>
                <Sparkles className="h-4 w-4" /> Clear
              </Button>
            </div>

            <div className="hidden lg:block">
              <OpportunityFilter filters={filters} onChange={updateFilters} onReset={resetFilters} onApply={() => setPage(1)} />
            </div>
          </div>

          <div className="space-y-6">
            <Card className="p-5">
              <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
                <Input label="Search" placeholder="Search opportunities, skills or providers..." icon={Search} value={filters.keyword} onChange={(event) => updateFilters({ keyword: event.target.value })} />
                <div className="flex gap-3">
                  <Button variant="secondary" as={Link} to="/register">
                    Tạo hồ sơ
                  </Button>
                  <Button as={Link} to="/login">
                    Đăng nhập
                  </Button>
                </div>
              </div>
            </Card>

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {loading ? (
                <LoadingSkeleton rows={3} className="md:col-span-2 xl:col-span-3" />
              ) : visible.map((opportunity) => (
                <OpportunityCard
                  key={opportunity.id}
                  opportunity={opportunity}
                  bookmarked={bookmarks.includes(opportunity.id)}
                  onToggleBookmark={toggleBookmark}
                />
              ))}
            </div>

            {error ? (
              <Card className="p-10 text-center text-body">{error}</Card>
            ) : null}

            {!loading && !error && visible.length === 0 ? (
              <EmptyState
                title="Không có cơ hội phù hợp"
                description="Hãy thử nới bộ lọc hoặc đổi từ khóa để xem thêm dữ liệu."
                actionLabel="Reset filters"
                onAction={resetFilters}
              />
            ) : null}

            <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
          </div>
        </div>
      </div>

      <Modal open={mobileFilterOpen} onClose={() => setMobileFilterOpen(false)} title="Filter opportunities" description="Bộ lọc dành cho mobile">
        <OpportunityFilter
          filters={filters}
          onChange={updateFilters}
          onReset={resetFilters}
          onApply={() => setMobileFilterOpen(false)}
          mobile
        />
      </Modal>
    </PublicLayout>
  );
}
