import { useMemo } from 'react';

export default function ParticleBackground({ count = 50 }) {
  const particles = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 20 + 15,
      delay: Math.random() * 10,
      opacity: Math.random() * 0.3 + 0.1,
      color: ['var(--supernova)', 'var(--nebula)', 'var(--stardust)'][Math.floor(Math.random() * 3)],
    }));
  }, [count]);

  // Starfield — tiny white dots that twinkle
  const stars = useMemo(() => {
    return Array.from({ length: 80 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 1.5 + 0.5,
      twinkleDuration: Math.random() * 4 + 2,
      delay: Math.random() * 5,
    }));
  }, []);

  return (
    <div style={{
      position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0,
    }}>
      {/* Starfield */}
      {stars.map(s => (
        <div
          key={`star-${s.id}`}
          style={{
            position: 'absolute',
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.size,
            height: s.size,
            borderRadius: '50%',
            backgroundColor: 'rgba(255,255,255,0.6)',
            animation: `twinkle ${s.twinkleDuration}s ease-in-out ${s.delay}s infinite`,
          }}
        />
      ))}

      {/* Colored particles */}
      {particles.map(p => (
        <div
          key={p.id}
          style={{
            position: 'absolute',
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            borderRadius: '50%',
            backgroundColor: p.color,
            opacity: p.opacity,
            animation: `particle-float ${p.duration}s ease-in-out ${p.delay}s infinite`,
            boxShadow: `0 0 ${p.size * 4}px ${p.color}`,
          }}
        />
      ))}

      {/* Aurora mesh gradient blobs */}
      <div style={{
        position: 'absolute', top: '5%', left: '10%',
        width: 500, height: 500, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255,69,0,0.1) 0%, transparent 70%)',
        filter: 'blur(80px)',
        animation: 'aurora-drift-1 18s ease-in-out infinite',
      }} />
      <div style={{
        position: 'absolute', top: '45%', right: '5%',
        width: 450, height: 450, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(102,0,255,0.1) 0%, transparent 70%)',
        filter: 'blur(80px)',
        animation: 'aurora-drift-2 22s ease-in-out infinite',
      }} />
      <div style={{
        position: 'absolute', bottom: '5%', left: '35%',
        width: 400, height: 400, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255,215,0,0.07) 0%, transparent 70%)',
        filter: 'blur(80px)',
        animation: 'aurora-drift-3 20s ease-in-out infinite',
      }} />
    </div>
  );
}
