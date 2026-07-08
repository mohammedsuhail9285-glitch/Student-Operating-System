import { motion } from 'framer-motion';

const variantStyles = {
  default: 'nebula-glass',
  cyan: 'glass-card-supernova',
  supernova: 'glass-card-supernova',
  purple: 'glass-card-nebula',
  nebula: 'glass-card-nebula',
  stardust: 'glass-card-stardust',
};

export default function GlassCard({
  children,
  variant = 'default',
  className = '',
  hover = true,
  onClick,
  style,
}) {
  return (
    <motion.div
      className={`${variantStyles[variant] || variantStyles.default} ${className}`}
      whileHover={hover ? { scale: 1.02, y: -4 } : {}}
      whileTap={onClick ? { scale: 0.98 } : {}}
      transition={{ type: 'spring', stiffness: 300, damping: 20, mass: 0.8 }}
      onClick={onClick}
      style={{ padding: '24px', cursor: onClick ? 'pointer' : 'default', ...style }}
    >
      {children}
    </motion.div>
  );
}
