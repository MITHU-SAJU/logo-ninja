import { motion } from 'framer-motion';
import './GlowButton.css';

export default function GlowButton({
  children,
  onClick,
  variant = '',
  large = false,
  className = '',
  ...props
}) {
  return (
    <motion.button
      className={`glow-btn ${variant} ${large ? 'large' : ''} ${className}`}
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      {...props}
    >
      {children}
    </motion.button>
  );
}
