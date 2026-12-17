import { ExternalLink, CheckCircle2, AlertOctagon, Calendar, Building2 } from 'lucide-react';
import GlassCard from './GlassCard';

export default function EvidenceCard({ item }) {
  const isSupporting = item.classification === 'SUPPORTING';

  return (
    <GlassCard hover padding="p-5" className="flex flex-col justify-between gap-3">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
          <span
            className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full border ${
              isSupporting
                ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30'
                : 'bg-rose-500/15 text-rose-300 border-rose-400/30'
            }`}
          >
            {isSupporting ? (
              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <AlertOctagon className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>{item.classification}</span>
          </span>
          {item.relevanceScore != null && (
            <span className="text-xs font-mono-tech text-[#38DDF5]">
              {item.relevanceScore}% match
            </span>
          )}
        </div>

        <h4 className="text-sm font-semibold text-[#F5F7FF] leading-snug">{item.title}</h4>

        <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-[#77849E]">
          <span className="inline-flex items-center gap-1">
            <Building2 className="w-3.5 h-3.5 text-[#AAB5CC]" aria-hidden="true" />
            {item.publisher}
          </span>
          <span className="inline-flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-[#AAB5CC]" aria-hidden="true" />
            {item.publishedAt}
          </span>
        </div>

        <p className="text-xs text-[#AAB5CC] leading-relaxed mt-3">{item.summary}</p>
      </div>

      {item.url && (
        <div className="pt-2 border-t border-white/[0.08]">
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4DA3FF] hover:text-[#38DDF5] transition-colors"
          >
            <span>Inspect External Source</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      )}
    </GlassCard>
  );
}
