import { motion } from 'framer-motion';

const agentNodes = [
  { label: '📚 Study', angle: 0, color: 'var(--cyan)' },
  { label: '💻 Code', angle: 60, color: 'var(--purple)' },
  { label: '💼 Career', angle: 120, color: 'var(--blue)' },
  { label: '📄 Resume', angle: 180, color: 'var(--green)' },
  { label: '🔬 Research', angle: 240, color: 'var(--amber)' },
  { label: '🧠 AI', angle: 300, color: 'var(--pink)' },
];

export default function AICoreBrain({ size = 320 }) {
  const center = size / 2;
  const orbitRadius = size * 0.36;
  const coreRadius = size * 0.14;
  const nodeRadius = size * 0.08;

  return (
    <div style={{
      position: 'relative', width: size, height: size,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      {/* Orbit ring */}
      <div style={{
        position: 'absolute', width: orbitRadius * 2, height: orbitRadius * 2,
        borderRadius: '50%', border: '1px solid rgba(6,182,212,0.15)',
      }} />
      <div style={{
        position: 'absolute', width: orbitRadius * 2.3, height: orbitRadius * 2.3,
        borderRadius: '50%', border: '1px dashed rgba(168,85,247,0.1)',
      }} />

      {/* Core */}
      <motion.div
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          width: coreRadius * 2, height: coreRadius * 2, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(6,182,212,0.3) 0%, rgba(6,182,212,0.05) 70%)',
          border: '2px solid rgba(6,182,212,0.4)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: size * 0.12, zIndex: 2,
          boxShadow: '0 0 40px rgba(6,182,212,0.3), inset 0 0 30px rgba(6,182,212,0.1)',
        }}
      >
        🧠
      </motion.div>

      {/* Agent Nodes */}
      {agentNodes.map((node, i) => {
        const rad = (node.angle * Math.PI) / 180;
        const x = center + orbitRadius * Math.cos(rad) - nodeRadius;
        const y = center + orbitRadius * Math.sin(rad) - nodeRadius;
        const lineEndX = center + (coreRadius + 5) * Math.cos(rad);
        const lineEndY = center + (coreRadius + 5) * Math.sin(rad);
        const lineStartX = center + (orbitRadius - nodeRadius) * Math.cos(rad);
        const lineStartY = center + (orbitRadius - nodeRadius) * Math.sin(rad);

        return (
          <div key={i}>
            {/* Connection line */}
            <svg style={{ position: 'absolute', top: 0, left: 0, width: size, height: size, zIndex: 0 }}>
              <motion.line
                x1={lineEndX} y1={lineEndY} x2={lineStartX} y2={lineStartY}
                stroke={node.color} strokeWidth={1} strokeOpacity={0.3}
                strokeDasharray="4 4"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.5, delay: i * 0.2 }}
              />
              {/* Animated pulse on line */}
              <motion.circle
                r={2}
                fill={node.color}
                animate={{
                  cx: [lineStartX, lineEndX],
                  cy: [lineStartY, lineEndY],
                  opacity: [0.8, 0],
                }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.5, ease: 'linear' }}
              />
            </svg>

            {/* Node */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + i * 0.15, type: 'spring', stiffness: 200 }}
              whileHover={{ scale: 1.2, zIndex: 10 }}
              style={{
                position: 'absolute', left: x, top: y,
                width: nodeRadius * 2, height: nodeRadius * 2,
                borderRadius: '50%', zIndex: 3,
                background: `radial-gradient(circle, ${node.color}22 0%, ${node.color}08 100%)`,
                border: `1.5px solid ${node.color}55`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: size * 0.055, cursor: 'pointer',
                flexDirection: 'column', gap: 1,
              }}
            >
              <span style={{ fontSize: size * 0.06 }}>{node.label.split(' ')[0]}</span>
              <span style={{ fontSize: size * 0.032, color: 'var(--text-secondary)', fontWeight: 500 }}>
                {node.label.split(' ')[1]}
              </span>
            </motion.div>
          </div>
        );
      })}

      {/* Rotating outer ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        style={{
          position: 'absolute', width: size * 0.9, height: size * 0.9,
          borderRadius: '50%', border: '1px solid rgba(168,85,247,0.08)',
        }}
      >
        {[0, 90, 180, 270].map(angle => {
          const rad = (angle * Math.PI) / 180;
          const dotX = (size * 0.45) + (size * 0.45) * Math.cos(rad) - 2;
          const dotY = (size * 0.45) + (size * 0.45) * Math.sin(rad) - 2;
          return (
            <div key={angle} style={{
              position: 'absolute', left: dotX, top: dotY,
              width: 4, height: 4, borderRadius: '50%',
              background: 'var(--purple)', opacity: 0.4,
            }} />
          );
        })}
      </motion.div>
    </div>
  );
}
