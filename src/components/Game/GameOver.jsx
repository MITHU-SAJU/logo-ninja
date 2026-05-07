import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Leaderboard from '../Game/Leaderboard';
import GlowButton from '../common/GlowButton';
import { getHighScore, setHighScore } from '../../utils/storage';
import './GameOver.css';

export default function GameOver({ score, reason, email, name, onReplay, onHome, onLogout }) {
  const [displayScore, setDisplayScore] = useState(0);
  const [highScore, setHS] = useState(0);
  const [isNewRecord, setIsNewRecord] = useState(false);

  useEffect(() => {
    const hs = getHighScore(email);
    setHS(hs);
    const newRecord = setHighScore(email, score, name);
    setIsNewRecord(newRecord);
    if (newRecord) setHS(score);

    // Counting animation
    let current = 0;
    const step = Math.max(1, Math.floor(score / 40));
    const interval = setInterval(() => {
      current = Math.min(current + step, score);
      setDisplayScore(current);
      if (current >= score) clearInterval(interval);
    }, 25);

    return () => clearInterval(interval);
  }, [score, email, name]);


  return (
    <motion.div
      className="gameover-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <motion.div
        className="gameover-card"
        initial={{ scale: 0.5, opacity: 0, y: 40 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      >
        <div className="gameover-icon">
          {reason === 'wrong' ? '💥' : '⏰'}
        </div>
        <h2 className="gameover-title">GAME OVER</h2>
        <p className="gameover-reason">
          {reason === 'wrong'
            ? 'You hit the wrong logo!'
            : "Time's up!"}
        </p>

        <div className="gameover-scores">
          <div className="gameover-score-block">
            <span className="gameover-score-label">Your Score</span>
            <motion.span
              className="gameover-score-value main"
              key={displayScore}
            >
              {displayScore}
            </motion.span>
          </div>
          <div className="gameover-score-block">
            <span className="gameover-score-label">Best Score</span>
            <span className="gameover-score-value high">{highScore}</span>
          </div>
        </div>

        {isNewRecord && (
          <motion.div
            className="gameover-new-record"
            initial={{ scale: 0, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.8, type: 'spring', stiffness: 200 }}
          >
            🏆 NEW HIGH SCORE! 🏆
          </motion.div>
        )}

        <div className="gameover-buttons">
          <GlowButton variant="success" large onClick={onReplay}>
            🔄 PLAY AGAIN
          </GlowButton>
          <GlowButton variant="info" onClick={onHome}>
            🏠 HOME
          </GlowButton>
          <GlowButton variant="danger" onClick={onLogout}>
            👤 CHANGE USER
          </GlowButton>
        </div>

      </motion.div>
    </motion.div>
  );
}
