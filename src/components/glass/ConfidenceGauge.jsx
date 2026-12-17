import { motion } from 'framer-motion';
import { getVerdictMeta } from '../../utils/verdictTheme';

export default function ConfidenceGauge({ score = 0, verdict = 'INSUFFICIENT EVIDENCE', size = 148 }) {
  const clamped = Math.max(0, Math.min(100, Number(score) || 0));
  const meta = getVerdictMeta(verdict);
  const strokeWidth = 10;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div
      className="relative inline-flex flex-col items-center justify-center"
      style={{ width: size, height: size }}
      role="img"
      aria-label={`Confidence score ${clamped} percent`}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth={strokeWidth}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke={meta.color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.05, ease: 'easeOut' }}
          style={{ filter: `drop-shadow(0 0 10px ${meta.color}88)` }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="text-3xl font-display font-bold text-[#F5F7FF]">{clamped}%</span>
        <span className="text-[11px] uppercase tracking-wider text-[#AAB5CC]">Confidence</span>
      </div>
    </div>
  );
}
