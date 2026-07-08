import { motion } from 'framer-motion';

const orbColors = {
  default: {
    primary: '#FF4500',
    secondary: '#6600FF',
    tertiary: '#FFD700',
  },
  study: {
    primary: '#FFD700',
    secondary: '#FF4500',
    tertiary: '#6600FF',
  },
  coding: {
    primary: '#6600FF',
    secondary: '#FF4500',
    tertiary: '#FFD700',
  },
  career: {
    primary: '#FF4500',
    secondary: '#FFD700',
    tertiary: '#6600FF',
  },
};

export default function EnergyOrb({ size = 320, activeAgent = 'default' }) {
  const colors = orbColors[activeAgent] || orbColors.default;
  const center = size / 2;
  const orbRadius = size * 0.22;

  return (
    <div style={{
      position: 'relative',
      width: size,
      height: size,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      {/* Outer glow ring 1 */}
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.15, 0.25, 0.15] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          width: orbRadius * 4.5,
          height: orbRadius * 4.5,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${colors.primary}15 0%, transparent 70%)`,
          border: `1px solid ${colors.primary}15`,
        }}
      />

      {/* Outer glow ring 2 */}
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        style={{
          position: 'absolute',
          width: orbRadius * 3.6,
          height: orbRadius * 3.6,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${colors.secondary}12 0%, transparent 70%)`,
          border: `1px solid ${colors.secondary}10`,
        }}
      />

      {/* Rotating orbit ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        style={{
          position: 'absolute',
          width: orbRadius * 3.8,
          height: orbRadius * 3.8,
          borderRadius: '50%',
          border: `1px dashed ${colors.primary}20`,
        }}
      >
        {[0, 120, 240].map((angle) => {
          const rad = (angle * Math.PI) / 180;
          const r = orbRadius * 1.9;
          const x = r + r * Math.cos(rad) - 4;
          const y = r + r * Math.sin(rad) - 4;
          return (
            <motion.div
              key={angle}
              animate={{ scale: [1, 1.5, 1], opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 2, repeat: Infinity, delay: angle / 360 }}
              style={{
                position: 'absolute',
                left: x,
                top: y,
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: colors.primary,
                boxShadow: `0 0 12px ${colors.primary}`,
              }}
            />
          );
        })}
      </motion.div>

      {/* Counter-rotating ring */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        style={{
          position: 'absolute',
          width: orbRadius * 3.2,
          height: orbRadius * 3.2,
          borderRadius: '50%',
          border: `1px solid ${colors.tertiary}10`,
        }}
      >
        {[0, 180].map((angle) => {
          const rad = (angle * Math.PI) / 180;
          const r = orbRadius * 1.6;
          const x = r + r * Math.cos(rad) - 3;
          const y = r + r * Math.sin(rad) - 3;
          return (
            <div
              key={angle}
              style={{
                position: 'absolute',
                left: x,
                top: y,
                width: 6,
                height: 6,
                borderRadius: '50%',
                background: colors.tertiary,
                opacity: 0.5,
                boxShadow: `0 0 8px ${colors.tertiary}`,
              }}
            />
          );
        })}
      </motion.div>

      {/* Pulse rings */}
      {[0, 1, 2].map((i) => (
        <motion.div
          key={`pulse-${i}`}
          animate={{
            scale: [1, 2.5],
            opacity: [0.3, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: i * 1,
            ease: 'easeOut',
          }}
          style={{
            position: 'absolute',
            width: orbRadius * 2,
            height: orbRadius * 2,
            borderRadius: '50%',
            border: `1px solid ${colors.primary}40`,
          }}
        />
      ))}

      {/* Core sphere - layered gradients for 3D effect */}
      <motion.div
        animate={{
          scale: [1, 1.06, 1],
        }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          width: orbRadius * 2,
          height: orbRadius * 2,
          borderRadius: '50%',
          position: 'relative',
          zIndex: 2,
          background: `
            radial-gradient(circle at 35% 35%, ${colors.primary}40 0%, transparent 50%),
            radial-gradient(circle at 65% 65%, ${colors.secondary}30 0%, transparent 50%),
            radial-gradient(circle at 50% 50%, ${colors.tertiary}15 0%, transparent 70%),
            radial-gradient(circle, ${colors.primary}20 0%, ${colors.secondary}10 50%, transparent 100%)
          `,
          border: `2px solid ${colors.primary}30`,
          boxShadow: `
            0 0 40px ${colors.primary}30,
            0 0 80px ${colors.secondary}15,
            inset 0 0 40px ${colors.primary}15,
            inset 0 -20px 40px ${colors.secondary}10
          `,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Inner light flicker */}
        <motion.div
          animate={{
            opacity: [0.4, 0.8, 0.4],
            scale: [0.8, 1, 0.8],
          }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            width: '60%',
            height: '60%',
            borderRadius: '50%',
            background: `radial-gradient(circle, ${colors.primary}50 0%, transparent 70%)`,
            mixBlendMode: 'screen',
          }}
        />

        {/* Center emoji */}
        <div style={{
          position: 'absolute',
          fontSize: size * 0.1,
          zIndex: 3,
        }}>
          🧠
        </div>
      </motion.div>

      {/* Agent labels */}
      {[
        { label: '📚 Study', angle: -30, color: colors.primary },
        { label: '💻 Code', angle: 90, color: colors.secondary },
        { label: '💼 Career', angle: 210, color: colors.tertiary },
      ].map((node, i) => {
        const rad = (node.angle * Math.PI) / 180;
        const dist = orbRadius * 2.4;
        const x = center + dist * Math.cos(rad);
        const y = center + dist * Math.sin(rad);

        return (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              delay: 0.5 + i * 0.2,
              type: 'spring',
              stiffness: 200,
              damping: 15,
            }}
            whileHover={{ scale: 1.15 }}
            style={{
              position: 'absolute',
              left: x - 28,
              top: y - 16,
              background: `${node.color}10`,
              border: `1px solid ${node.color}25`,
              borderRadius: 12,
              padding: '6px 12px',
              fontSize: size * 0.04,
              color: node.color,
              fontWeight: 600,
              fontFamily: 'var(--font-heading)',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              backdropFilter: 'blur(12px)',
              zIndex: 5,
            }}
          >
            {node.label}
          </motion.div>
        );
      })}

      {/* SVG connection lines */}
      <svg style={{ position: 'absolute', top: 0, left: 0, width: size, height: size, zIndex: 1 }}>
        {[
          { angle: -30, color: colors.primary },
          { angle: 90, color: colors.secondary },
          { angle: 210, color: colors.tertiary },
        ].map((line, i) => {
          const rad = (line.angle * Math.PI) / 180;
          const innerDist = orbRadius + 5;
          const outerDist = orbRadius * 2;
          return (
            <motion.line
              key={i}
              x1={center + innerDist * Math.cos(rad)}
              y1={center + innerDist * Math.sin(rad)}
              x2={center + outerDist * Math.cos(rad)}
              y2={center + outerDist * Math.sin(rad)}
              stroke={line.color}
              strokeWidth={1}
              strokeOpacity={0.2}
              strokeDasharray="4 4"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, delay: i * 0.3 }}
            />
          );
        })}
      </svg>
    </div>
  );
}
