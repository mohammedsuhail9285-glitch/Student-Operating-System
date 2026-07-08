import { motion } from 'framer-motion';

const colorMap = {
  cyan: { bar: 'var(--cyan)', glow: 'var(--cyan-glow)' },
  purple: { bar: 'var(--purple)', glow: 'var(--purple-glow)' },
  blue: { bar: 'var(--blue)', glow: 'var(--blue-glow)' },
  green: { bar: 'var(--green)', glow: 'rgba(16,185,129,0.4)' },
  amber: { bar: 'var(--amber)', glow: 'rgba(245,158,11,0.4)' },
  pink: { bar: 'var(--pink)', glow: 'rgba(236,72,153,0.4)' },
};

export default function ProgressBar({
  value = 0,
  color = 'cyan',
  label = '',
  showValue = true,
  height = 8,
  className = '',
}) {
  const c = colorMap[color] || colorMap.cyan;

  return (
    <div className={className}>
      {(label || showValue) && (
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: '0.8rem' }}>
          <span style={{ color: 'var(--text-secondary)' }}>{label}</span>
          {showValue && <span style={{ color: c.bar, fontWeight: 600 }}>{value}%</span>}
        </div>
      )}
      <div style={{
        width: '100%', height, borderRadius: height,
        background: 'rgba(255,255,255,0.05)', overflow: 'hidden',
      }}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          style={{
            height: '100%', borderRadius: height,
            background: `linear-gradient(90deg, ${c.bar}, ${c.bar}dd)`,
            boxShadow: `0 0 10px ${c.glow}`,
            position: 'relative', overflow: 'hidden',
          }}
        >
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
            backgroundSize: '200% 100%',
            animation: 'shimmer 3s linear infinite',
          }} />
        </motion.div>
      </div>
    </div>
  );
}
