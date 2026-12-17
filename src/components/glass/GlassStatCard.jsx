import { useEffect, useState } from 'react';
import GlassCard from './GlassCard';

export default function GlassStatCard({
  title,
  value,
  suffix = '',
  subtitle,
  icon: Icon,
  accentColor = '#4DA3FF',
  trend,
}) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const target = Number(value) || 0;
    if (target === 0) {
      setDisplayValue(0);
      return;
    }
    const duration = 700;
    const start = performance.now();
    let rafId;

    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(target * eased));
      if (progress < 1) rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [value]);

  return (
    <GlassCard hover className="relative overflow-hidden">
      <div
        className="absolute -right-8 -top-8 w-28 h-28 rounded-full blur-2xl opacity-25 pointer-events-none"
        style={{ backgroundColor: accentColor }}
      />
      <div className="flex items-start justify-between gap-3 relative z-10">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-[#AAB5CC]">{title}</p>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-3xl font-display font-bold text-[#F5F7FF]">
              {displayValue}
              {suffix}
            </span>
            {trend && (
              <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-white/[0.08] text-[#38DDF5]">
                {trend}
              </span>
            )}
          </div>
          {subtitle && <p className="mt-1.5 text-xs text-[#77849E]">{subtitle}</p>}
        </div>
        {Icon && (
          <div
            className="p-3 rounded-2xl border border-white/[0.14] bg-white/[0.05] shrink-0"
            style={{ color: accentColor }}
          >
            <Icon className="w-5 h-5" aria-hidden="true" />
          </div>
        )}
      </div>
    </GlassCard>
  );
}
