import { getVerdictMeta } from '../../utils/verdictTheme';
import GlassCard from './GlassCard';

export function VerdictBadge({ verdict, size = 'md' }) {
  const meta = getVerdictMeta(verdict);
  const Icon = meta.Icon;
  const sizeClass = size === 'sm' ? 'px-2.5 py-1 text-[11px] gap-1.5' : 'px-3.5 py-1.5 text-xs gap-2';

  return (
    <span
      className={`inline-flex items-center font-semibold tracking-wide rounded-full border ${meta.bgClass} ${meta.borderClass} ${meta.textClass} ${sizeClass}`}
    >
      <Icon className={size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4'} aria-hidden="true" />
      <span>{meta.label}</span>
    </span>
  );
}

export default function VerdictCard({ verdict, confidence, explanation, analysisId }) {
  const meta = getVerdictMeta(verdict);
  const Icon = meta.Icon;

  return (
    <GlassCard
      className={`relative overflow-hidden border ${meta.borderClass} ${meta.glowClass}`}
      padding="p-6"
    >
      <div
        className="absolute -right-12 -top-12 w-44 h-44 rounded-full blur-3xl opacity-20 pointer-events-none"
        style={{ backgroundColor: meta.color }}
      />
      <div className="relative z-10 flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <VerdictBadge verdict={verdict} />
          {analysisId && (
            <span className="font-mono-tech text-xs text-[#AAB5CC] bg-white/[0.06] px-2.5 py-1 rounded-lg border border-white/[0.1]">
              {analysisId}
            </span>
          )}
        </div>
        <div className="flex items-center gap-3 mt-1">
          <div className={`p-3 rounded-2xl border ${meta.bgClass} ${meta.borderClass} ${meta.textClass}`}>
            <Icon className="w-7 h-7" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-display font-bold text-[#F5F7FF]">
              {meta.shortLabel}
            </h2>
            <p className="text-xs text-[#AAB5CC]">
              Multimodal Verdict: <strong className={meta.textClass}>{meta.label}</strong> ({confidence}% confidence)
            </p>
          </div>
        </div>
        <p className="text-sm text-[#AAB5CC] leading-relaxed mt-1">
          {explanation || meta.description}
        </p>
      </div>
    </GlassCard>
  );
}
