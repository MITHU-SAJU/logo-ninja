import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

function Particle({ x, y, color }) {
  const angle = Math.random() * Math.PI * 2;
  const dist = Math.random() * 120 + 40;
  const tx = Math.cos(angle) * dist;
  const ty = Math.sin(angle) * dist;
  const size = Math.random() * 8 + 3;

  return (
    <motion.div
      initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
      animate={{ x: tx, y: ty, opacity: 0, scale: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: size,
        height: size,
        borderRadius: '50%',
        background: color,
        boxShadow: `0 0 8px ${color}, 0 0 16px ${color}`,
        pointerEvents: 'none',
        zIndex: 100,
      }}
    />
  );
}

export default function ParticleExplosion({ x, y, color }) {
  const [particles] = useState(() =>
    Array.from({ length: 24 }, (_, i) => ({ id: i }))
  );

  if (x == null || y == null) return null;

  return (
    <AnimatePresence>
      {particles.map((p) => (
        <Particle key={p.id} x={x} y={y} color={color || '#00f0ff'} />
      ))}
      {/* Central flash */}
      <motion.div
        key="flash"
        initial={{ scale: 0, opacity: 1 }}
        animate={{ scale: 3, opacity: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        style={{
          position: 'absolute',
          left: x - 20,
          top: y - 20,
          width: 40,
          height: 40,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${color || '#00f0ff'} 0%, transparent 70%)`,
          pointerEvents: 'none',
          zIndex: 99,
        }}
      />
    </AnimatePresence>
  );
}
