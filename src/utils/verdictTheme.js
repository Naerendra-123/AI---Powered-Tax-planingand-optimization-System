import { CheckCircle2, AlertTriangle, XCircle, HelpCircle } from 'lucide-react';

export const VERDICT_META = {
  TRUE: {
    label: 'TRUE',
    shortLabel: 'Verified True',
    color: '#22C55E',
    textClass: 'text-emerald-400',
    bgClass: 'bg-emerald-500/15',
    borderClass: 'border-emerald-400/35',
    glowClass: 'shadow-[0_0_32px_-8px_rgba(34,197,94,0.45)]',
    Icon: CheckCircle2,
    description: 'Visual forensics, metadata, and external evidence strongly corroborate the submitted claim.',
  },
  MISLEADING: {
    label: 'MISLEADING',
    shortLabel: 'Misleading Context',
    color: '#F59E0B',
    textClass: 'text-amber-400',
    bgClass: 'bg-amber-500/15',
    borderClass: 'border-amber-400/35',
    glowClass: 'shadow-[0_0_32px_-8px_rgba(245,158,11,0.45)]',
    Icon: AlertTriangle,
    description: 'Media may be real or partially accurate, but temporal, spatial, or contextual framing is deceptive.',
  },
  FALSE: {
    label: 'FALSE',
    shortLabel: 'Fabricated / False',
    color: '#EF4444',
    textClass: 'text-rose-400',
    bgClass: 'bg-rose-500/15',
    borderClass: 'border-rose-400/35',
    glowClass: 'shadow-[0_0_32px_-8px_rgba(239,68,68,0.45)]',
    Icon: XCircle,
    description: 'Forensic signals or authoritative external evidence directly contradict the claim or indicate synthesis.',
  },
  'INSUFFICIENT EVIDENCE': {
    label: 'INSUFFICIENT EVIDENCE',
    shortLabel: 'Insufficient Evidence',
    color: '#94A3B8',
    textClass: 'text-slate-300',
    bgClass: 'bg-slate-400/15',
    borderClass: 'border-slate-400/30',
    glowClass: 'shadow-[0_0_28px_-8px_rgba(148,163,184,0.3)]',
    Icon: HelpCircle,
    description: 'Available metadata and external OSINT records are insufficient to conclusively verify or refute.',
  },
};

export function getVerdictMeta(verdict) {
  return VERDICT_META[verdict] || VERDICT_META['INSUFFICIENT EVIDENCE'];
}
