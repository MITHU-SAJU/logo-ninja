import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getLeaderboard } from '../../utils/storage';
import './Leaderboard.css';

const RANK_MEDALS = ['🥇', '🥈', '🥉'];

export default function Leaderboard({ currentEmail }) {
  const [entries, setEntries] = useState([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setEntries(getLeaderboard());
  }, []);

  const currentRank =
    entries.findIndex(
      (e) => e.email === currentEmail
    ) + 1;

  return (
    <>
      {/* Button */}
      <motion.button
        className="leaderboard-btn"
        onClick={() => setOpen(true)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        🏆 Leaderboard
      </motion.button>

      {/* Popup */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="leaderboard-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              className="leaderboard-panel"
              initial={{
                opacity: 0,
                scale: 0.8,
                y: 40,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                scale: 0.8,
                y: 40,
              }}
              transition={{
                type: 'spring',
                stiffness: 220,
                damping: 20,
              }}
              onClick={(e) =>
                e.stopPropagation()
              }
            >
              {/* Header */}
              <div className="leaderboard-header">
                <h2>🏆 Leaderboard</h2>

                <button
                  className="leaderboard-close"
                  onClick={() =>
                    setOpen(false)
                  }
                >
                  ✕
                </button>
              </div>

              {/* Rank */}
              {currentRank > 0 && (
                <div className="leaderboard-rank-box">
                  Your Rank:
                  <span>
                    #{currentRank}
                  </span>
                </div>
              )}

              {/* Entries */}
              <div className="leaderboard-list">
                {entries.map((entry, index) => (
                  <div
                    key={entry.email}
                    className="leaderboard-entry"
                  >
                    <div className="leaderboard-left">
                      <span className="leaderboard-medal">
                        {RANK_MEDALS[index] ||
                          index + 1}
                      </span>

                      <div>
                        <div className="leaderboard-name">
                          {entry.name}
                        </div>

                        <div className="leaderboard-email">
                          {entry.email}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}