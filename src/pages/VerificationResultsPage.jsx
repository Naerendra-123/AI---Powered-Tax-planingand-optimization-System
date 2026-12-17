import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronDown,
  FileCode2,
  Camera,
  ScanEye,
  MessageSquareQuote,
  Clock,
  MapPin,
  Globe2,
  BrainCircuit,
  ArrowLeft,
  Download,
} from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import GlassCard from '../components/glass/GlassCard';
import GlassButton from '../components/glass/GlassButton';
import GlassModal from '../components/glass/GlassModal';
import VerdictCard from '../components/glass/VerdictCard';
import ConfidenceGauge from '../components/glass/ConfidenceGauge';
import EvidenceCard from '../components/glass/EvidenceCard';
import { fetchAnalyses, fetchAnalysisById } from '../utils/api';

function AccordionPanel({ title, icon: Icon, badge, defaultOpen = true, children }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <GlassCard padding="p-0" className="overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left hover:bg-white/[0.04] transition-colors"
      >
        <div className="flex items-center gap-3">
          {Icon && (
            <div className="p-2 rounded-xl bg-white/[0.06] border border-white/[0.12] text-[#38DDF5]">
              <Icon className="w-4 h-4" aria-hidden="true" />
            </div>
          )}
          <span className="text-sm sm:text-base font-display font-semibold text-[#F5F7FF]">
            {title}
          </span>
          {badge && (
            <span className="text-[11px] font-mono-tech px-2.5 py-0.5 rounded-full bg-white/[0.07] text-[#AAB5CC] border border-white/[0.12]">
              {badge}
            </span>
          )}
        </div>
        <ChevronDown
          className={`w-4 h-4 text-[#AAB5CC] transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 pt-1 border-t border-white/[0.08]">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </GlassCard>
  );
}

export default function VerificationResultsPage() {
  const { id } = useParams();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [jsonModalOpen, setJsonModalOpen] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError('');
    if (id) {
      fetchAnalysisById(id)
        .then(setReport)
        .catch((err) => setError(err.message))
        .finally(() => setLoading(false));
    } else {
      fetchAnalyses({ limit: 1 })
        .then((res) => {
          if (res.items && res.items.length > 0) setReport(res.items[0]);
          else setError('No verification reports found.');
        })
        .catch((err) => setError(err.message))
        .finally(() => setLoading(false));
    }
  }, [id]);

  if (loading) {
    return (
      <DashboardLayout>
        <div className="space-y-4">
          <GlassCard className="h-44 animate-pulse" />
          <GlassCard className="h-64 animate-pulse" />
        </div>
      </DashboardLayout>
    );
  }

  if (error || !report) {
    return (
      <DashboardLayout>
        <GlassCard className="border-rose-400/35 text-center py-12">
          <p className="text-base text-rose-300">{error || 'Report unavailable.'}</p>
          <Link to="/history" className="inline-block mt-4">
            <GlassButton variant="secondary" size="sm">
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Analysis History</span>
            </GlassButton>
          </Link>
        </GlassCard>
      </DashboardLayout>
    );
  }

  const supporting = (report.evidence || []).filter((e) => e.classification === 'SUPPORTING');
  const contradicting = (report.evidence || []).filter((e) => e.classification !== 'SUPPORTING');

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link to="/history">
              <GlassButton variant="secondary" size="sm">
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>History</span>
              </GlassButton>
            </Link>
            <div>
              <span className="text-xs font-mono-tech text-[#38DDF5]">{report.id}</span>
              <h1 className="text-xl sm:text-2xl font-display font-bold text-[#F5F7FF]">
                Verification Investigation Report
              </h1>
            </div>
          </div>
          <GlassButton variant="secondary" size="sm" onClick={() => setJsonModalOpen(true)}>
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Inspect Raw JSON</span>
          </GlassButton>
        </div>

        {/* Top Section: Uploaded image, Submitted caption, VerdictCard, ConfidenceGauge */}
        <div className="grid lg:grid-cols-12 gap-5 items-stretch">
          <GlassCard className="lg:col-span-5 flex flex-col justify-between gap-4">
            <div className="rounded-2xl overflow-hidden bg-[#080D1B]/70 border border-white/[0.12] flex items-center justify-center max-h-72">
              <img
                src={report.imageUrl}
                alt={report.imageName}
                className="max-h-72 w-full object-contain"
              />
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-[#77849E] font-semibold">
                Submitted Caption
              </p>
              <p className="text-sm text-[#F5F7FF] mt-1 leading-relaxed">“{report.caption}”</p>
              <div className="flex flex-wrap gap-3 mt-3 text-xs text-[#AAB5CC]">
                <span>Location: <strong className="text-[#F5F7FF]">{report.claimedLocation}</strong></span>
                <span>•</span>
                <span>Claimed Date: <strong className="text-[#F5F7FF]">{report.claimedDate}</strong></span>
              </div>
            </div>
          </GlassCard>

          <div className="lg:col-span-7 flex flex-col gap-5 justify-between">
            <VerdictCard
              verdict={report.verdict}
              confidence={report.confidence}
              explanation={report.explanation}
              analysisId={report.id}
            />

            <GlassCard className="flex flex-col sm:flex-row items-center justify-between gap-6">
              <ConfidenceGauge score={report.confidence} verdict={report.verdict} />
              <div className="flex-1 grid grid-cols-2 gap-3 w-full">
                <div className="p-3.5 rounded-2xl bg-white/[0.04] border border-white/[0.1]">
                  <p className="text-[11px] uppercase tracking-wider text-[#77849E]">Manipulation Risk</p>
                  <p className="text-xl font-display font-bold text-[#F5F7FF] mt-1">
                    {report.cvFindings?.manipulationScore ?? 0}%
                  </p>
                </div>
                <div className="p-3.5 rounded-2xl bg-white/[0.04] border border-white/[0.1]">
                  <p className="text-[11px] uppercase tracking-wider text-[#77849E]">AI Synthesis Prob.</p>
                  <p className="text-xl font-display font-bold text-[#38DDF5] mt-1">
                    {report.cvFindings?.aiGenerationProbability ?? 0}%
                  </p>
                </div>
                <div className="p-3.5 rounded-2xl bg-white/[0.04] border border-white/[0.1]">
                  <p className="text-[11px] uppercase tracking-wider text-[#77849E]">Temporal Score</p>
                  <p className="text-xl font-display font-bold text-[#F5F7FF] mt-1">
                    {report.temporalConsistency?.score ?? 0}%
                  </p>
                </div>
                <div className="p-3.5 rounded-2xl bg-white/[0.04] border border-white/[0.1]">
                  <p className="text-[11px] uppercase tracking-wider text-[#77849E]">Geo Score</p>
                  <p className="text-xl font-display font-bold text-[#B7A2FF] mt-1">
                    {report.geographicalConsistency?.score ?? 0}%
                  </p>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>

        {/* Expandable Glass Panels */}
        <div className="space-y-4">
          {/* Image Metadata & EXIF */}
          <AccordionPanel
            title="Image Metadata & EXIF Forensics"
            icon={Camera}
            badge={report.exif?.present ? 'EXIF Present' : 'EXIF Stripped'}
          >
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-3 text-xs">
              <div className="p-3 rounded-xl bg-white/[0.04] border border-white/[0.08]">
                <span className="text-[#77849E] block">Format & Dimensions</span>
                <span className="text-[#F5F7FF] font-medium mt-0.5 block">
                  {report.metadata?.format} • {report.metadata?.width}×{report.metadata?.height} ({report.metadata?.aspectRatio})
                </span>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.04] border border-white/[0.08]">
                <span className="text-[#77849E] block">Camera Make / Model</span>
                <span className="text-[#F5F7FF] font-medium mt-0.5 block">
                  {report.exif?.cameraMake ? `${report.exif.cameraMake} ${report.exif.cameraModel || ''}` : 'Not recorded'}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.04] border border-white/[0.08]">
                <span className="text-[#77849E] block">Software / Pipeline</span>
                <span className="text-[#F5F7FF] font-medium mt-0.5 block">
                  {report.exif?.software || 'None detected'}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.04] border border-white/[0.08]">
                <span className="text-[#77849E] block">EXIF DateTimeOriginal</span>
                <span className="text-[#F5F7FF] font-mono-tech mt-0.5 block">
                  {report.exif?.dateTimeOriginal || 'Unavailable'}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.04] border border-white/[0.08]">
                <span className="text-[#77849E] block">Embedded GPS</span>
                <span className="text-[#F5F7FF] font-mono-tech mt-0.5 block">
                  {report.exif?.gps
                    ? `${report.exif.gps.latitude}, ${report.exif.gps.longitude}`
                    : 'No GPS coordinates'}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.04] border border-white/[0.08]">
                <span className="text-[#77849E] block">SHA-256 Digest</span>
                <span className="text-[#38DDF5] font-mono-tech mt-0.5 block truncate">
                  {report.metadata?.sha256}
                </span>
              </div>
            </div>
          </AccordionPanel>

          {/* Computer Vision Findings & OCR */}
          <AccordionPanel title="Computer Vision Findings & OCR Extracted Text" icon={ScanEye}>
            <div className="grid md:grid-cols-2 gap-4 mt-3 text-xs">
              <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/[0.08] space-y-2">
                <p className="font-semibold text-[#F5F7FF]">Visual Forensics & ELA</p>
                <p className="text-[#AAB5CC] leading-relaxed">{report.cvFindings?.elaStatus}</p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {(report.cvFindings?.detectedObjects || []).map((obj) => (
                    <span
                      key={obj}
                      className="px-2.5 py-1 rounded-full bg-[#4DA3FF]/15 text-[#4DA3FF] border border-[#4DA3FF]/30 text-[11px]"
                    >
                      {obj}
                    </span>
                  ))}
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/[0.08] space-y-2">
                <p className="font-semibold text-[#F5F7FF]">OCR Extracted Text</p>
                <p className="font-mono-tech text-[#38DDF5] bg-[#080D1B]/60 p-3 rounded-xl border border-white/[0.08]">
                  {report.ocrText}
                </p>
              </div>
            </div>
          </AccordionPanel>

          {/* NLP Claim Extraction */}
          <AccordionPanel title="NLP Claim Extraction" icon={MessageSquareQuote}>
            <div className="mt-3 space-y-3 text-xs">
              <p className="text-sm text-[#F5F7FF] font-medium">{report.nlpClaims?.primaryClaim}</p>
              <div className="flex flex-wrap gap-2">
                {(report.nlpClaims?.entities || []).map((ent) => (
                  <span
                    key={ent}
                    className="px-2.5 py-1 rounded-full bg-[#9B7BFF]/15 text-[#B7A2FF] border border-[#9B7BFF]/30"
                  >
                    Entity: {ent}
                  </span>
                ))}
              </div>
              <ul className="list-disc list-inside space-y-1 text-[#AAB5CC]">
                {(report.nlpClaims?.checkableAssertions || []).map((a, i) => (
                  <li key={i}>{a}</li>
                ))}
              </ul>
            </div>
          </AccordionPanel>

          {/* Temporal & Geographical Consistency */}
          <div className="grid md:grid-cols-2 gap-4">
            <AccordionPanel
              title="Temporal Consistency"
              icon={Clock}
              badge={report.temporalConsistency?.status}
            >
              <p className="text-xs text-[#AAB5CC] leading-relaxed mt-3">
                {report.temporalConsistency?.summary}
              </p>
            </AccordionPanel>
            <AccordionPanel
              title="Geographical Consistency"
              icon={MapPin}
              badge={report.geographicalConsistency?.status}
            >
              <p className="text-xs text-[#AAB5CC] leading-relaxed mt-3">
                {report.geographicalConsistency?.summary}
              </p>
            </AccordionPanel>
          </div>

          {/* Web Evidence: Supporting & Contradicting */}
          <AccordionPanel
            title="Web & OSINT Evidence Retrieval"
            icon={Globe2}
            badge={`${(report.evidence || []).length} Sources`}
          >
            <div className="mt-3 space-y-5">
              {supporting.length > 0 && (
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-emerald-400 mb-2.5">
                    Supporting Evidence ({supporting.length})
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    {supporting.map((item) => (
                      <EvidenceCard key={item.id} item={item} />
                    ))}
                  </div>
                </div>
              )}

              {contradicting.length > 0 && (
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-rose-400 mb-2.5">
                    Contradicting Evidence ({contradicting.length})
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    {contradicting.map((item) => (
                      <EvidenceCard key={item.id} item={item} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </AccordionPanel>

          {/* Final AI Explanation */}
          <AccordionPanel title="Final Explainable AI (XAI) Reasoning" icon={BrainCircuit}>
            <p className="text-sm text-[#AAB5CC] leading-relaxed mt-3">{report.explanation}</p>
          </AccordionPanel>
        </div>
      </div>

      <GlassModal
        isOpen={jsonModalOpen}
        onClose={() => setJsonModalOpen(false)}
        title="Raw Verification Payload"
        subtitle={`Structured forensic output for ${report.id}`}
        maxWidth="max-w-2xl"
      >
        <pre className="max-h-96 overflow-auto p-4 rounded-2xl bg-[#080D1B]/85 border border-white/[0.12] text-xs font-mono-tech text-[#38DDF5]">
          {JSON.stringify(report, null, 2)}
        </pre>
      </GlassModal>
    </DashboardLayout>
  );
}
