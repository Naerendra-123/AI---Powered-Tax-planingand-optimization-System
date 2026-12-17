import { motion } from 'framer-motion';

const VARIANTS = {
  primary:
    'bg-gradient-to-r from-[#4DA3FF] via-[#38DDF5] to-[#9B7BFF] text-[#080D1B] font-semibold shadow-[0_0_24px_-4px_rgba(77,163,255,0.55)] hover:shadow-[0_0_34px_-2px_rgba(56,221,245,0.75)]',
  secondary:
    'bg-white/[0.07] hover:bg-white/[0.12] text-[#F5F7FF] border border-white/[0.16] hover:border-[#4DA3FF]/50 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.5)]',
  ghost:
    'bg-transparent hover:bg-white/[0.08] text-[#AAB5CC] hover:text-[#F5F7FF] border border-transparent hover:border-white/[0.12]',
  danger:
    'bg-rose-500/20 hover:bg-rose-500/30 text-rose-200 border border-rose-400/35 hover:border-rose-400/60 shadow-[0_0_20px_-6px_rgba(239,68,68,0.45)]',
};

const SIZES = {
  sm: 'px-3.5 py-2 text-xs rounded-xl gap-1.5',
  md: 'px-5 py-2.5 text-sm rounded-2xl gap-2',
  lg: 'px-6 py-3.5 text-base rounded-2xl gap-2.5',
};

export default function GlassButton({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  type = 'button',
  onClick,
  ...props
}) {
  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      whileHover={disabled ? undefined : { y: -1.5 }}
      whileTap={disabled ? undefined : { scale: 0.98 }}
      transition={{ duration: 0.16 }}
      className={`inline-flex items-center justify-center font-medium transition-all duration-200 select-none backdrop-blur-md disabled:opacity-45 disabled:cursor-not-allowed ${VARIANTS[variant] || VARIANTS.primary} ${SIZES[size] || SIZES.md} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}
