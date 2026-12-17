import { motion } from 'framer-motion';

export default function GlassCard({
  children,
  className = '',
  hover = false,
  padding = 'p-6',
  rounded = 'rounded-[20px]',
  as = 'div',
  onClick,
  ...props
}) {
  const Component = motion[as] || motion.div;

  return (
    <Component
      onClick={onClick}
      whileHover={hover ? { y: -3 } : undefined}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      className={`glass-surface ${hover ? 'glass-surface-hover cursor-pointer' : ''} ${rounded} ${padding} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
