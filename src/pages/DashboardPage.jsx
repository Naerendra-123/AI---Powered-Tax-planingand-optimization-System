import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  BarChart,
  Bar,
} from 'recharts';
import {
  Activity,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  ArrowRight,
  Plus,
} from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import GlassCard from '../components/glass/GlassCard';
import GlassStatCard from '../components/glass/GlassStatCard';
import GlassButton from '../components/glass/GlassButton';
import { VerdictBadge } from '../components/glass/VerdictCard';
import { fetchDashboard } from '../utils/api';

const GLASS_TOOLTIP_STYLE = {
  backgroundColor: 'rgba(10, 16, 34, 0.88)',
  backdropFilter: 'blur(16px)',
  border: '1px solid rgba(255,255,255,0.16)',
  borderRadius: '14px',
  color: '#F5F7FF',
  fontSize: '12px',
};

export default function DashboardPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDashboard()
      .then((res) => setData(res))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Welcome heading */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-mono-tech uppercase tracking-widest text-[#38DDF5]">
              Intelligence Overview
            </span>
            <h1 className="text-2xl sm:text-3xl font-display font-bold text-[#F5F7FF] mt-1">
              Multimodal Verification Command Center
            </h1>
            <p className="text-sm text-[#AAB5CC] mt-1">
              Real-time telemetry across forensic image analysis, EXIF checks, and claim verification.
            </p>
          </div>
          <Link to="/analyze">
            <GlassButton>
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>New Analysis</span>
            </GlassButton>
          </Link>
        </div>

        {error && (
          <GlassCard className="border-rose-400/35 text-rose-300 text-sm">
            {error} — Ensure the backend server is running on port 5000.
          </GlassCard>
        )}

        {/* KPI Stat Cards */}
        {loading ? (
          <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <GlassCard key={i} className="h-32 animate-pulse bg-white/[0.04]" />
            ))}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <GlassStatCard
              title="Total Analyses"
              value={data?.stats?.totalAnalyses ?? 0}
              subtitle={`Avg confidence ${data?.stats?.avgConfidence ?? 0}%`}
              icon={Activity}
              accentColor="#4DA3FF"
              trend="Live"
            />
            <GlassStatCard
              title="Verified True Claims"
              value={data?.stats?.verifiedTrue ?? 0}
              subtitle="Corroborated by EXIF & OSINT"
              icon={CheckCircle2}
              accentColor="#22C55E"
            />
            <GlassStatCard
              title="Misleading Claims"
              value={data?.stats?.misleadingClaims ?? 0}
              subtitle="Out-of-context or altered framing"
              icon={AlertTriangle}
              accentColor="#F59E0B"
            />
            <GlassStatCard
              title="False Claims"
              value={data?.stats?.falseClaims ?? 0}
              subtitle="Fabricated or synthetic media"
              icon={XCircle}
              accentColor="#EF4444"
            />
          </div>
        )}

        {/* Interactive Recharts Grid */}
        {!loading && data && (
          <div className="grid lg:grid-cols-2 gap-5">
            {/* 1. Verification Verdict Distribution */}
            <GlassCard>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-base font-display font-semibold text-[#F5F7FF]">
                    Verification Verdict Distribution
                  </h2>
                  <p className="text-xs text-[#77849E]">Breakdown across all investigated claims</p>
                </div>
              </div>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={data.verdictDistribution}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={56}
                      outerRadius={88}
                      paddingAngle={4}
                    >
                      {data.verdictDistribution.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} stroke="rgba(255,255,255,0.12)" />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={GLASS_TOOLTIP_STYLE} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex flex-wrap justify-center gap-4 mt-2">
                {data.verdictDistribution.map((v) => (
                  <div key={v.name} className="flex items-center gap-2 text-xs text-[#AAB5CC]">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: v.color }} />
                    <span>
                      {v.name}: <strong className="text-[#F5F7FF]">{v.value}</strong>
                    </span>
                  </div>
                ))}
              </div>
            </GlassCard>

            {/* 2. Analysis Activity Over Time */}
            <GlassCard>
              <div className="mb-4">
                <h2 className="text-base font-display font-semibold text-[#F5F7FF]">
                  Analysis Activity Over Time
                </h2>
                <p className="text-xs text-[#77849E]">Daily total submissions vs flagged misinformation</p>
              </div>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data.activityOverTime}>
                    <defs>
                      <linearGradient id="totalGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#4DA3FF" stopOpacity={0.45} />
                        <stop offset="95%" stopColor="#4DA3FF" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="flagGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#9B7BFF" stopOpacity={0.45} />
                        <stop offset="95%" stopColor="#9B7BFF" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
                    <XAxis dataKey="date" stroke="#77849E" tick={{ fontSize: 11 }} />
                    <YAxis stroke="#77849E" tick={{ fontSize: 11 }} allowDecimals={false} />
                    <Tooltip contentStyle={GLASS_TOOLTIP_STYLE} />
                    <Area
                      type="monotone"
                      dataKey="total"
                      name="Total Analyses"
                      stroke="#4DA3FF"
                      fillOpacity={1}
                      fill="url(#totalGrad)"
                    />
                    <Area
                      type="monotone"
                      dataKey="flagged"
                      name="Flagged (False/Misleading)"
                      stroke="#9B7BFF"
                      fillOpacity={1}
                      fill="url(#flagGrad)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </GlassCard>

            {/* 3. Evidence Source Distribution */}
            <GlassCard>
              <div className="mb-4">
                <h2 className="text-base font-display font-semibold text-[#F5F7FF]">
                  Evidence Source Distribution
                </h2>
                <p className="text-xs text-[#77849E]">Top publishers & forensic telemetry providers</p>
              </div>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data.sourceDistribution} layout="vertical" margin={{ left: 10 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
                    <XAxis type="number" stroke="#77849E" tick={{ fontSize: 11 }} allowDecimals={false} />
                    <YAxis
                      type="category"
                      dataKey="source"
                      width={130}
                      stroke="#AAB5CC"
                      tick={{ fontSize: 11 }}
                    />
                    <Tooltip contentStyle={GLASS_TOOLTIP_STYLE} />
                    <Bar dataKey="count" name="Citations" fill="#38DDF5" radius={[0, 8, 8, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </GlassCard>

            {/* 4. Analysis Statistics */}
            <GlassCard>
              <div className="mb-4">
                <h2 className="text-base font-display font-semibold text-[#F5F7FF]">
                  Analysis Statistics
                </h2>
                <p className="text-xs text-[#77849E]">Confidence, EXIF availability & evidence balance</p>
              </div>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data.analysisStats}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
                    <XAxis dataKey="metric" stroke="#AAB5CC" tick={{ fontSize: 11 }} />
                    <YAxis stroke="#77849E" tick={{ fontSize: 11 }} />
                    <Tooltip contentStyle={GLASS_TOOLTIP_STYLE} />
                    <Bar dataKey="value" name="Score / Count" fill="#9B7BFF" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </GlassCard>
          </div>
        )}

        {/* Recent Analysis Activity */}
        <GlassCard>
          <div className="flex items-center justify-between gap-4 mb-4">
            <div>
              <h2 className="text-base font-display font-semibold text-[#F5F7FF]">
                Recent Analysis Activity
              </h2>
              <p className="text-xs text-[#77849E]">Latest multimodal verification investigations</p>
            </div>
            <Link to="/history">
              <GlassButton variant="ghost" size="sm">
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </GlassButton>
            </Link>
          </div>

          <div className="space-y-3">
            {(data?.recentAnalyses || []).map((item) => (
              <Link
                key={item.id}
                to={`/reports/${item.id}`}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-3.5 rounded-2xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.1] hover:border-[#4DA3FF]/35 transition-all"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <img
                    src={item.imageUrl}
                    alt={item.imageName}
                    className="w-16 h-12 rounded-xl object-cover border border-white/[0.14] shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono-tech text-xs text-[#38DDF5]">{item.id}</span>
                      <span className="text-xs text-[#77849E]">
                        {new Date(item.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-[#F5F7FF] truncate mt-0.5">{item.caption}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                  <span className="text-xs font-mono-tech text-[#AAB5CC]">{item.confidence}% conf.</span>
                  <VerdictBadge verdict={item.verdict} size="sm" />
                </div>
              </Link>
            ))}
          </div>
        </GlassCard>
      </div>
    </DashboardLayout>
  );
}
