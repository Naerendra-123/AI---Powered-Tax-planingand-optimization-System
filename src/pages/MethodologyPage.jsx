import { ScanEye, FileSearch, MessageSquareQuote, Globe2, GitCompare, ShieldCheck } from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import GlassCard from '../components/glass/GlassCard';

const STAGES = [
  {
    title: '1. Cryptographic Ingestion & Dimensions',
    desc: 'Every uploaded image is hashed with SHA-256 and inspected for container format, resolution, and aspect ratio anomalies.',
    Icon: ScanEye,
  },
  {
    title: '2. EXIF, XMP & GPS Forensics',
    desc: 'Parses embedded TIFF/EXIF/XMP metadata to surface camera hardware, editing/generative software signatures, original timestamps, and GPS coordinates.',
    Icon: FileSearch,
  },
  {
    title: '3. NLP Claim Decomposition',
    desc: 'Extracts named entities, quantitative assertions, temporal markers, and spatial claims from the user-submitted caption.',
    Icon: MessageSquareQuote,
  },
  {
    title: '4. Live OSINT Evidence Retrieval',
    desc: 'Queries external knowledge graphs and fact-checking references to retrieve corroborating or contradicting context.',
    Icon: Globe2,
  },
  {
    title: '5. Temporal & Geographical Consistency',
    desc: 'Cross-checks claimed event dates and locations against EXIF DateTimeOriginal and GPS telemetry to expose out-of-context repurposing.',
    Icon: GitCompare,
  },
  {
    title: '6. Explainable Verdict Synthesis',
    desc: 'Aggregates multimodal signals into TRUE, MISLEADING, FALSE, or INSUFFICIENT EVIDENCE with a calibrated confidence gauge.',
    Icon: ShieldCheck,
  },
];

export default function MethodologyPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <span className="text-xs font-mono-tech uppercase tracking-widest text-[#38DDF5]">
            Academic Architecture
          </span>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-[#F5F7FF] mt-1">
            Multimodal Verification Methodology
          </h1>
          <p className="text-sm text-[#AAB5CC] mt-1 max-w-3xl">
            How VeriSight AI combines computer vision forensics, metadata analysis, natural language processing, and external evidence retrieval.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {STAGES.map(({ title, desc, Icon }) => (
            <GlassCard key={title} hover className="flex flex-col gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/[0.06] border border-white/[0.14] flex items-center justify-center text-[#38DDF5]">
                <Icon className="w-5 h-5" aria-hidden="true" />
              </div>
              <h2 className="text-base font-display font-semibold text-[#F5F7FF]">{title}</h2>
              <p className="text-sm text-[#AAB5CC] leading-relaxed">{desc}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
