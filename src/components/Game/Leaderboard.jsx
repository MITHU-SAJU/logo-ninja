import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getLeaderboard } from '../../utils/storage';
import './Leaderboard.css';

const RANK_MEDALS = ['🥇', '🥈', '🥉'];

export default function Leaderboard({ currentEmail }) {
  const [entries, setEntries] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setEntries(getLeaderboard());
  }, [isOpen]);

  const currentRank = entries.findIndex((e) => e.email === currentEmail) + 1;

  return (
    <>
      {/* Toggle button */}
      <motion.button
        className="leaderboard-toggle"
        onClick={() => setIsOpen((v) => !v)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        title="Leaderboard"
      >
        🏆 Leaderboard
      </motion.button>

      {/* Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="leaderboard-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              className="leaderboard-panel"
              initial={{ scale: 0.85, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.85, opacity: 0, y: 30 }}
              transition={{ type: 'spring', damping: 22, stiffness: 260 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="leaderboard-header">
                <span className="leaderboard-icon">🏆</span>
                <h2 className="leaderboard-title">LEADERBOARD</h2>
              </div>

              {currentRank > 0 && (
                <div className="leaderboard-your-rank">
                  Your rank: <span className="rank-number">#{currentRank}</span>
                </div>
              )}

              <div className="leaderboard-list">
                {entries.length === 0 ? (
                  <div className="leaderboard-empty">
                    No scores yet. Be the first to play!
                  </div>
                ) : (
                  entries.slice(0, 10).map((entry, idx) => {
                    const isCurrentUser = entry.email === currentEmail;
                    return (
                      <motion.div
                        key={entry.email}
                        className={`leaderboard-row ${isCurrentUser ? 'current-user' : ''} ${idx < 3 ? 'top-three' : ''}`}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.06 }}
                      >
                        <div className="lb-rank">
                          {idx < 3 ? (
                            <span className="lb-medal">{RANK_MEDALS[idx]}</span>
                          ) : (
                            <span className="lb-rank-num">#{idx + 1}</span>
                          )}
                        </div>
                        <div className="lb-user">
                          <div className="lb-avatar">
                            {entry.email.charAt(0).toUpperCase()}
                          </div>
                          <span className="lb-email">{entry.email}</span>
                          {isCurrentUser && <span className="lb-you-badge">YOU</span>}
                        </div>
                        <div className="lb-score">{entry.score.toLocaleString()}</div>
                      </motion.div>
                    );
                  })
                )}
              </div>

              <motion.button
                className="leaderboard-close"
                onClick={() => setIsOpen(false)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                ✕
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
