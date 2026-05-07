import { motion } from 'framer-motion';
import './Logo.css';

export default function Logo({ data, onClick }) {
  const { flyId, id, name, url, color, x, speed, rotation, scale, drift } = data;

  const handleClick = (e) => {
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    onClick(flyId, id, cx, cy, color);
  };

  return (
    <motion.div
      className="flying-logo"
      style={{
        left: `${x}%`,
        '--logo-color': color,
      }}
      initial={{
        bottom: -80,
        rotate: 0,
        scale: scale * 0.5,
        opacity: 0,
      }}
      animate={{
        bottom: '110%',
        rotate: rotation,
        scale: [scale * 0.5, scale, scale * 1.1, scale],
        opacity: [0, 1, 1, 0.8],
        x: [0, drift / 2, drift, drift / 2],
      }}
      transition={{
        duration: speed,
        ease: 'linear',
        scale: {
          duration: speed,
          times: [0, 0.2, 0.5, 1],
        },
        opacity: {
          duration: speed,
          times: [0, 0.05, 0.8, 1],
        },
      }}
      onClick={handleClick}
      title={name}
    >
      <img src={url} alt={name} draggable={false} />
    </motion.div>
  );
}
