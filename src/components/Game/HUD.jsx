import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import './HUD.css';

export default function HUD({ email, score, timeLeft, targetLogo, combo }) {
  const [scorePop, setScorePop] = useState(false);
  const multiplier = Math.floor(combo / 3) + 1;

  // Pop animation on score change
  useEffect(() => {
    if (score === 0) return;
    setScorePop(true);
    const t = setTimeout(() => setScorePop(false), 300);
    return () => clearTimeout(t);
  }, [score]);

  return (
    <div className="hud">
      {/* Player */}
      <div className="hud-player">
        <div className="hud-avatar">🥷</div>
        <span className="hud-email">{email}</span>
      </div>

      {/* Score */}
      <div className="hud-score-area">
        <span className="hud-score-label">Score</span>
        <motion.span
          className={`hud-score ${scorePop ? 'pop' : ''}`}
          key={score}
          initial={{ scale: 1.3 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.2 }}
        >
          {score}
        </motion.span>
      </div>

      {/* Target */}
      <div className="hud-target">
        <div>
          <div className="hud-target-label">🎯 Target</div>
          <div className="hud-target-name">{targetLogo?.name}</div>
        </div>
        <div className="hud-target-logo">
          <img src={targetLogo?.url} alt={targetLogo?.name} />
        </div>
      </div>

      {/* Combo */}
      {combo > 0 && (
        <motion.div
          className="hud-combo"
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          key={combo}
        >
          <span className="hud-combo-label">Combo</span>
          <span className="hud-combo-value">{combo}</span>
          {multiplier > 1 && (
            <span className="hud-combo-multiplier">x{multiplier}</span>
          )}
        </motion.div>
      )}

      {/* Timer */}
      <div className="hud-timer-area">
        <span className="hud-timer-label">Time</span>
        <span className={`hud-timer ${timeLeft <= 10 ? 'warning' : ''}`}>
          {timeLeft}s
        </span>
      </div>
    </div>
  );
}
