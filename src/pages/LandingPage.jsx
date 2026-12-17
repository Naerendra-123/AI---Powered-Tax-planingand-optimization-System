import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Sparkles,
  ArrowRight,
  ScanEye,
  FileSearch,
  MessageSquareQuote,
  Globe2,
  BrainCircuit,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  ChevronRight,
} from 'lucide-react';
import GlassNavbar from '../components/glass/GlassNavbar';
import GlassCard from '../components/glass/GlassCard';
import GlassButton from '../components/glass/GlassButton';

const PIPELINE_PREVIEW = [
  {
    step: '01',
    title: 'Image Analysis',
    desc: 'ELA noise mapping, AI-synthesis screening & OCR text extraction.',
    Icon: ScanEye,
    accent: '#4DA3FF',
  },
  {
    step: '02',
    title: 'Claim Verification',
    desc: 'NLP decomposition of captions, entities, dates & spatial assertions.',
    Icon: MessageSquareQuote,
    accent: '#38DDF5',
  },
  {
    step: '03',
    title: 'Evidence Retrieval',
    desc: 'Cross-referencing EXIF GPS/timestamps against live OSINT sources.',
    Icon: Globe2,
    accent: '#9B7BFF',
  },
  {
    step: '04',
    title: 'Final Verdict',
    desc: 'Calibrated confidence score with explainable multimodal reasoning.',
    Icon: ShieldCheck,
    accent: '#22C55E',
  },
];

const FEATURES = [
  {
    title: 'Intelligent Image Analysis',
    desc: 'Detects generative diffusion artifacts, Error Level Analysis (ELA) compression anomalies, and embedded visual text via OCR.',
    Icon: ScanEye,
    color: '#4DA3FF',
  },
  {
    title: 'EXIF Metadata Forensics',
    desc: 'Extracts camera make/model, editing software signatures, original capture timestamps, and embedded GPS coordinates.',
    Icon: FileSearch,
    color: '#38DDF5',
  },
  {
    title: 'NLP-Based Claim Extraction',
    desc: 'Parses accompanying captions into structured entities, quantitative assertions, temporal markers, and geographic claims.',
    Icon: MessageSquareQuote,
    color: '#9B7BFF',
  },
  {
    title: 'Real-Time Evidence Retrieval',
    desc: 'Queries external knowledge graphs and fact-checking records to surface supporting and contradicting evidence cards.',
    Icon: Globe2,
    color: '#B7A2FF',
  },
  {
    title: 'Explainable AI Verification',
    desc: 'Synthesizes transparent temporal, geographical, and visual consistency scores into an auditable investigation report.',
    Icon: BrainCircuit,
    color: '#22C55E',
  },
];

const PARTICLES = [
  { top: '14%', left: '10%', size: 5, delay: 0 },
  { top: '28%', left: '82%', size: 6, delay: 1.2 },
  { top: '62%', left: '16%', size: 4, delay: 2.1 },
  { top: '74%', left: '74%', size: 5, delay: 0.7 },
  { top: '42%', left: '52%', size: 4, delay: 1.8 },
  { top: '20%', left: '46%', size: 3, delay: 2.6 },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Ambient glowing orbs & subtle animated particles */}
      <div className="fixed inset-0 pointer-events-none z-0" aria-hidden="true">
        <div className="absolute -top-32 -left-24 w-[32rem] h-[32rem] rounded-full bg-[#4DA3FF]/18 blur-[140px] animate-float-slow" />
        <div
          className="absolute top-1/4 -right-24 w-[30rem] h-[30rem] rounded-full bg-[#9B7BFF]/18 blur-[140px] animate-float-slow"
          style={{ animationDelay: '2.5s' }}
        />
        <div className="absolute bottom-0 left-1/3 w-[28rem] h-[28rem] rounded-full bg-[#38DDF5]/12 blur-[130px]" />

        {PARTICLES.map((p, idx) => (
          <motion.span
            key={idx}
            className="absolute rounded-full bg-[#38DDF5]/60 shadow-[0_0_12px_#38DDF5]"
            style={{ top: p.top, left: p.left, width: p.size, height: p.size }}
            animate={{ y: [0, -14, 0], opacity: [0.35, 0.9, 0.35] }}
            transition={{ repeat: Infinity, duration: 5 + idx, delay: p.delay, ease: 'easeInOut' }}
          />
        ))}
      </div>

      <GlassNavbar />

      {/* Hero Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-14 pb-20 lg:pt-20 lg:pb-28">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-surface text-xs font-medium text-[#38DDF5] mb-6">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>AI-Powered Multimodal Misinformation Detection & Fact Verification System</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight text-[#F5F7FF] leading-[1.08]">
              See Beyond{' '}
              <span className="bg-gradient-to-r from-[#4DA3FF] via-[#38DDF5] to-[#9B7BFF] bg-clip-text text-transparent">
                the Image.
              </span>
            </h1>

            <p className="mt-5 text-base sm:text-lg text-[#AAB5CC] max-w-2xl leading-relaxed">
              AI-powered multimodal misinformation detection and fact verification. Combine pixel-level forensics, EXIF metadata inspection, NLP claim extraction, and real-time evidence retrieval in one unified investigation workspace.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link to="/analyze">
                <GlassButton size="lg">
                  <span>Start Fact Checking.</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </GlassButton>
              </Link>
              <a href="#how-it-works">
                <GlassButton variant="secondary" size="lg">
                  <span>Explore How It Works.</span>
                </GlassButton>
              </a>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 max-w-lg">
              <div className="glass-surface rounded-2xl p-3.5">
                <p className="text-xl font-display font-bold text-[#F5F7FF]">7-Stage</p>
                <p className="text-xs text-[#77849E] mt-0.5">Forensic Pipeline</p>
              </div>
              <div className="glass-surface rounded-2xl p-3.5">
                <p className="text-xl font-display font-bold text-[#38DDF5]">EXIF + NLP</p>
                <p className="text-xs text-[#77849E] mt-0.5">Multimodal Fusion</p>
              </div>
              <div className="glass-surface rounded-2xl p-3.5">
                <p className="text-xl font-display font-bold text-[#B7A2FF]">XAI</p>
                <p className="text-xs text-[#77849E] mt-0.5">Explainable Verdicts</p>
              </div>
            </div>
          </motion.div>

          {/* Abstract AI Network Visualization & Floating Translucent Info Cards */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-5 relative"
          >
            <GlassCard className="relative overflow-hidden border-[#4DA3FF]/25 p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono-tech text-[#38DDF5]">MULTIMODAL NEURAL GRAPH</span>
                <span className="inline-flex items-center gap-1.5 text-[11px] text-emerald-300 bg-emerald-500/15 border border-emerald-400/30 px-2.5 py-0.5 rounded-full">
                  <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                  LIVE ENGINE
                </span>
              </div>

              {/* Abstract AI Network SVG */}
              <svg viewBox="0 0 360 220" className="w-full h-52" aria-label="Abstract AI verification network diagram">
                <defs>
                  <linearGradient id="netLine" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#4DA3FF" stopOpacity="0.7" />
                    <stop offset="100%" stopColor="#9B7BFF" stopOpacity="0.7" />
                  </linearGradient>
                </defs>
                {/* Connections */}
                <g stroke="url(#netLine)" strokeWidth="1.5" strokeOpacity="0.65">
                  <line x1="60" y1="55" x2="180" y2="110" />
                  <line x1="60" y1="165" x2="180" y2="110" />
                  <line x1="180" y1="40" x2="180" y2="110" />
                  <line x1="180" y1="110" x2="300" y2="65" />
                  <line x1="180" y1="110" x2="300" y2="155" />
                  <line x1="60" y1="55" x2="180" y2="40" strokeDasharray="4 4" />
                  <line x1="60" y1="165" x2="300" y2="155" strokeDasharray="4 4" />
                </g>
                {/* Nodes */}
                <circle cx="60" cy="55" r="16" fill="rgba(77,163,255,0.22)" stroke="#4DA3FF" strokeWidth="1.5" />
                <text x="60" y="59" fill="#F5F7FF" fontSize="9" textAnchor="middle" fontFamily="monospace">EXIF</text>

                <circle cx="60" cy="165" r="16" fill="rgba(56,221,245,0.2)" stroke="#38DDF5" strokeWidth="1.5" />
                <text x="60" y="169" fill="#F5F7FF" fontSize="9" textAnchor="middle" fontFamily="monospace">NLP</text>

                <circle cx="180" cy="40" r="16" fill="rgba(155,123,255,0.22)" stroke="#9B7BFF" strokeWidth="1.5" />
                <text x="180" y="44" fill="#F5F7FF" fontSize="9" textAnchor="middle" fontFamily="monospace">ELA</text>

                <circle cx="180" cy="110" r="26" fill="rgba(77,163,255,0.28)" stroke="#38DDF5" strokeWidth="2" />
                <text x="180" y="113" fill="#F5F7FF" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">FUSION</text>

                <circle cx="300" cy="65" r="16" fill="rgba(183,162,255,0.22)" stroke="#B7A2FF" strokeWidth="1.5" />
                <text x="300" y="69" fill="#F5F7FF" fontSize="9" textAnchor="middle" fontFamily="monospace">OSINT</text>

                <circle cx="300" cy="155" r="18" fill="rgba(34,197,94,0.22)" stroke="#22C55E" strokeWidth="1.5" />
                <text x="300" y="159" fill="#F5F7FF" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">VERDICT</text>
              </svg>

              {/* Floating translucent info cards */}
              <div className="grid sm:grid-cols-2 gap-3 mt-3">
                <div className="p-3 rounded-2xl bg-white/[0.05] border border-white/[0.12]">
                  <div className="flex items-center gap-2 text-xs font-semibold text-amber-300">
                    <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Temporal Mismatch</span>
                  </div>
                  <p className="text-[11px] text-[#AAB5CC] mt-1">
                    EXIF 2023-04-12 vs Claimed 2026-12-14
                  </p>
                </div>
                <div className="p-3 rounded-2xl bg-white/[0.05] border border-white/[0.12]">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#38DDF5]">
                    <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Confidence: 87%</span>
                  </div>
                  <p className="text-[11px] text-[#AAB5CC] mt-1">
                    Cross-checked with 3 OSINT records
                  </p>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </section>

      {/* Demonstration Preview: Image Analysis -> Claim Verification -> Evidence Retrieval -> Final Verdict */}
      <section id="how-it-works" className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-mono-tech uppercase tracking-widest text-[#38DDF5]">
            Verification Architecture
          </span>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-[#F5F7FF] mt-2">
            End-to-End Multimodal Pipeline
          </h2>
          <p className="text-sm text-[#AAB5CC] mt-2">
            Every submission progresses through four synchronized intelligence stages before a final verdict is issued.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
          {PIPELINE_PREVIEW.map((item, idx) => {
            const Icon = item.Icon;
            return (
              <div key={item.step} className="relative flex items-stretch">
                <GlassCard hover className="w-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div
                        className="p-2.5 rounded-xl bg-white/[0.06] border border-white/[0.14]"
                        style={{ color: item.accent }}
                      >
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono-tech text-xs text-[#77849E]">{item.step}</span>
                    </div>
                    <h3 className="text-base font-display font-semibold text-[#F5F7FF]">{item.title}</h3>
                    <p className="text-xs text-[#AAB5CC] mt-2 leading-relaxed">{item.desc}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-white/[0.08] flex items-center justify-between text-[11px] text-[#77849E]">
                    <span>Stage {idx + 1}</span>
                    {idx < PIPELINE_PREVIEW.length - 1 && (
                      <ChevronRight className="w-4 h-4 text-[#4DA3FF] hidden lg:block" aria-hidden="true" />
                    )}
                  </div>
                </GlassCard>
              </div>
            );
          })}
        </div>
      </section>

      {/* Feature Sections */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-14 pb-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-mono-tech uppercase tracking-widest text-[#9B7BFF]">
              Core Capabilities
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-[#F5F7FF] mt-2">
              Forensic Precision Meets Explainable AI
            </h2>
          </div>
          <Link to="/dashboard">
            <GlassButton variant="secondary" size="sm">
              <span>Open Investigation Dashboard</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </GlassButton>
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((feat) => {
            const Icon = feat.Icon;
            return (
              <GlassCard key={feat.title} hover className="flex flex-col gap-3">
                <div
                  className="w-11 h-11 rounded-2xl bg-white/[0.06] border border-white/[0.14] flex items-center justify-center"
                  style={{ color: feat.color }}
                >
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-display font-semibold text-[#F5F7FF]">{feat.title}</h3>
                <p className="text-sm text-[#AAB5CC] leading-relaxed">{feat.desc}</p>
              </GlassCard>
            );
          })}
        </div>
      </section>
    </div>
  );
}
