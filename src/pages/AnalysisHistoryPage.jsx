import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Search, Eye, Trash2, ChevronLeft, ChevronRight, Calendar } from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import GlassCard from '../components/glass/GlassCard';
import GlassButton from '../components/glass/GlassButton';
import GlassInput from '../components/glass/GlassInput';
import GlassModal from '../components/glass/GlassModal';
import { VerdictBadge } from '../components/glass/VerdictCard';
import { useToast } from '../components/ToastProvider';
import { deleteAnalysis, fetchAnalyses } from '../utils/api';

const VERDICT_FILTERS = ['ALL', 'TRUE', 'MISLEADING', 'FALSE', 'INSUFFICIENT EVIDENCE'];

export default function AnalysisHistoryPage() {
  const { addToast } = useToast();
  const [items, setItems] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState('');
  const [verdict, setVerdict] = useState('ALL');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [page, setPage] = useState(1);

  const [deleteTarget, setDeleteTarget] = useState(null);

  const loadHistory = useCallback(() => {
    setLoading(true);
    fetchAnalyses({ search, verdict, dateFrom, dateTo, page, limit: 6 })
      .then((res) => {
        setItems(res.items || []);
        setPagination(res.pagination || { page: 1, totalPages: 1, total: 0 });
      })
      .catch((err) => {
        addToast({ title: 'Error', message: err.message, type: 'error' });
      })
      .finally(() => setLoading(false));
  }, [search, verdict, dateFrom, dateTo, page, addToast]);

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteAnalysis(deleteTarget.id);
      addToast({
        title: 'Deleted',
        message: `Removed ${deleteTarget.id} from analysis history.`,
        type: 'success',
      });
      setDeleteTarget(null);
      loadHistory();
    } catch (err) {
      addToast({ title: 'Delete failed', message: err.message, type: 'error' });
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <span className="text-xs font-mono-tech uppercase tracking-widest text-[#38DDF5]">
            Investigation Archive
          </span>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-[#F5F7FF] mt-1">
            Analysis History
          </h1>
          <p className="text-sm text-[#AAB5CC] mt-1">
            Search, filter, and inspect past multimodal misinformation verification reports.
          </p>
        </div>

        {/* Filters */}
        <GlassCard className="space-y-4">
          <div className="grid md:grid-cols-12 gap-4 items-end">
            <div className="md:col-span-5">
              <GlassInput
                label="Search"
                icon={Search}
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="Search ID, caption, location, or filename..."
              />
            </div>
            <div className="md:col-span-3">
              <GlassInput
                label="From Date"
                icon={Calendar}
                type="date"
                value={dateFrom}
                onChange={(e) => {
                  setDateFrom(e.target.value);
                  setPage(1);
                }}
              />
            </div>
            <div className="md:col-span-3">
              <GlassInput
                label="To Date"
                icon={Calendar}
                type="date"
                value={dateTo}
                onChange={(e) => {
                  setDateTo(e.target.value);
                  setPage(1);
                }}
              />
            </div>
            <div className="md:col-span-1">
              <GlassButton
                variant="secondary"
                size="md"
                className="w-full"
                onClick={() => {
                  setSearch('');
                  setVerdict('ALL');
                  setDateFrom('');
                  setDateTo('');
                  setPage(1);
                }}
              >
                Reset
              </GlassButton>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            {VERDICT_FILTERS.map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => {
                  setVerdict(v);
                  setPage(1);
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all ${
                  verdict === v
                    ? 'bg-[#4DA3FF]/25 border-[#4DA3FF]/60 text-[#F5F7FF] shadow-[0_0_16px_-4px_rgba(77,163,255,0.5)]'
                    : 'bg-white/[0.04] border-white/[0.12] text-[#AAB5CC] hover:bg-white/[0.08]'
                }`}
              >
                {v}
              </button>
            ))}
          </div>
        </GlassCard>

        {/* Results */}
        {loading ? (
          <div className="grid md:grid-cols-2 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <GlassCard key={i} className="h-40 animate-pulse" />
            ))}
          </div>
        ) : items.length === 0 ? (
          <GlassCard className="text-center py-12">
            <p className="text-base text-[#AAB5CC]">No matching verification records found.</p>
          </GlassCard>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {items.map((item) => (
              <GlassCard key={item.id} hover className="flex flex-col justify-between gap-4">
                <div className="flex gap-4">
                  <img
                    src={item.imageUrl}
                    alt={item.imageName}
                    className="w-24 h-24 rounded-2xl object-cover border border-white/[0.14] shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-tech text-xs text-[#38DDF5]">{item.id}</span>
                      <span className="text-xs text-[#77849E]">
                        {new Date(item.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-[#F5F7FF] line-clamp-2 mt-1.5">
                      {item.caption}
                    </p>
                    <div className="flex flex-wrap items-center gap-2.5 mt-3">
                      <VerdictBadge verdict={item.verdict} size="sm" />
                      <span className="text-xs font-mono-tech text-[#AAB5CC]">
                        {item.confidence}% confidence
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 pt-3 border-t border-white/[0.08]">
                  <span className="text-xs text-[#77849E] truncate">{item.claimedLocation}</span>
                  <div className="flex items-center gap-2">
                    <Link to={`/reports/${item.id}`}>
                      <GlassButton variant="secondary" size="sm">
                        <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>View Report</span>
                      </GlassButton>
                    </Link>
                    <GlassButton
                      variant="ghost"
                      size="sm"
                      aria-label={`Delete ${item.id}`}
                      onClick={() => setDeleteTarget(item)}
                    >
                      <Trash2 className="w-3.5 h-3.5 text-rose-400" aria-hidden="true" />
                    </GlassButton>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        )}

        {/* Pagination */}
        <div className="flex items-center justify-between gap-4">
          <p className="text-xs text-[#77849E]">
            Showing page <strong className="text-[#F5F7FF]">{pagination.page}</strong> of{' '}
            <strong className="text-[#F5F7FF]">{pagination.totalPages}</strong> ({pagination.total} total)
          </p>
          <div className="flex items-center gap-2">
            <GlassButton
              variant="secondary"
              size="sm"
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              <span>Prev</span>
            </GlassButton>
            <GlassButton
              variant="secondary"
              size="sm"
              disabled={page >= pagination.totalPages}
              onClick={() => setPage((p) => p + 1)}
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </GlassButton>
          </div>
        </div>
      </div>

      <GlassModal
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        title="Delete Verification Record"
        subtitle="This action permanently removes the investigation report from storage."
      >
        <p className="text-sm text-[#AAB5CC]">
          Are you sure you want to delete{' '}
          <span className="font-mono-tech text-[#F5F7FF]">{deleteTarget?.id}</span>?
        </p>
        <div className="flex justify-end gap-3 mt-6">
          <GlassButton variant="secondary" size="sm" onClick={() => setDeleteTarget(null)}>
            Cancel
          </GlassButton>
          <GlassButton variant="danger" size="sm" onClick={handleConfirmDelete}>
            Delete Permanently
          </GlassButton>
        </div>
      </GlassModal>
    </DashboardLayout>
  );
}
