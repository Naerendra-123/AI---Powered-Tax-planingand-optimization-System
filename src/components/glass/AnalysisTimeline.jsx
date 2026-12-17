import { motion } from 'framer-motion';
import {
  UploadCloud,
  FileSearch,
  ScanEye,
  MessageSquareQuote,
  Globe2,
  GitCompare,
  FileCheck2,
  Check,
  Loader2,
} from 'lucide-react';
import GlassCard from './GlassCard';

const PIPELINE_STEPS = [
  { stage: 1, title: 'Uploading image', desc: 'Ingesting media & computing SHA-256 hash', Icon: UploadCloud },
  { stage: 2, title: 'Extracting metadata', desc: 'Parsing EXIF, XMP, software & GPS headers', Icon: FileSearch },
  { stage: 3, title: 'Analyzing visual content', desc: 'Running ELA & synthetic artifact screening', Icon: ScanEye },
  { stage: 4, title: 'Extracting factual claims', desc: 'NLP entity, date & spatial claim decomposition', Icon: MessageSquareQuote },
  { stage: 5, title: 'Searching external evidence', desc: 'Querying OSINT & knowledge graph sources', Icon: Globe2 },
  { stage: 6, title: 'Comparing multimodal evidence', desc: 'Cross-checking temporal & geographic consistency', Icon: GitCompare },
  { stage: 7, title: 'Generating verification report', desc: 'Synthesizing explainable AI verdict & confidence', Icon: FileCheck2 },
];

export default function AnalysisTimeline({ currentStage = 1, status = 'processing', logs = [] }) {
  return (
    <GlassCard className="border-[#4DA3FF]/25">
      <div className="flex items-center justify-between gap-4 mb-5">
        <div>
          <h3 className="text-base font-display font-semibold text-[#F5F7FF]">
            Live Multimodal Verification Pipeline
          </h3>
          <p className="text-xs text-[#AAB5CC] mt-0.5">
            Real-time telemetry streamed from the backend forensics engine
          </p>
        </div>
        <span className="font-mono-tech text-xs px-3 py-1 rounded-full bg-[#4DA3FF]/15 text-[#38DDF5] border border-[#4DA3FF]/30">
          Stage {Math.min(currentStage, 7)} / 7
        </span>
      </div>

      <div className="space-y-3" role="status" aria-live="polite">
        {PIPELINE_STEPS.map((step) => {
          const isCompleted = status === 'completed' || currentStage > step.stage;
          const isActive = status !== 'completed' && currentStage === step.stage;
          const StepIcon = step.Icon;
          const matchingLog = logs.find((l) => l.stage === step.stage);

          return (
            <motion.div
              key={step.stage}
              initial={{ opacity: 0.65 }}
              animate={{ opacity: isCompleted || isActive ? 1 : 0.45 }}
              className={`flex items-start gap-3.5 p-3.5 rounded-2xl border transition-all ${
                isActive
                  ? 'bg-[#4DA3FF]/10 border-[#4DA3FF]/45 shadow-[0_0_24px_-8px_rgba(77,163,255,0.45)]'
                  : isCompleted
                  ? 'bg-emerald-500/[0.08] border-emerald-400/25'
                  : 'bg-white/[0.03] border-white/[0.08]'
              }`}
            >
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border ${
                  isCompleted
                    ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-300'
                    : isActive
                    ? 'bg-[#4DA3FF]/20 border-[#38DDF5]/50 text-[#38DDF5]'
                    : 'bg-white/[0.05] border-white/[0.1] text-[#77849E]'
                }`}
              >
                {isCompleted ? (
                  <Check className="w-4 h-4" aria-hidden="true" />
                ) : isActive ? (
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                ) : (
                  <StepIcon className="w-4 h-4" aria-hidden="true" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-medium text-[#F5F7FF]">
                    {step.stage}. {step.title}
                  </p>
                  <span className="text-[11px] font-mono-tech text-[#77849E]">
                    {isCompleted ? 'DONE' : isActive ? 'ACTIVE' : 'QUEUED'}
                  </span>
                </div>
                <p className="text-xs text-[#AAB5CC] mt-0.5">
                  {matchingLog ? matchingLog.message : step.desc}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </GlassCard>
  );
}
