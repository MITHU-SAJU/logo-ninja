import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import useGameLogic from '../../hooks/useGameLogic';
import useSound from '../../hooks/useSound';
import useScreenShake from '../../hooks/useScreenShake';

import HUD from './HUD';
import Logo from './Logo';
import GameOver from './GameOver';
import ParticleExplosion from '../Effects/ParticleExplosion';
import GlowButton from '../common/GlowButton';
import Leaderboard from './Leaderboard';
import "../Game/Leaderboard.css";

import LOGOS from '../../utils/logos';

import './GameArena.css';
import '../Effects/Effects.css';

function BrokenGlass() {
  const shards = useMemo(() => {
    const pieces = [];

    for (let i = 0; i < 16; i++) {
      const row = Math.floor(i / 4);
      const col = i % 4;

      const tx = (Math.random() - 0.5) * 600;
      const ty = (Math.random() - 0.5) * 600;
      const rot = (Math.random() - 0.5) * 360;

      pieces.push({
        id: i,
        left: `${col * 25}%`,
        top: `${row * 25}%`,
        width: '25%',
        height: '25%',
        clipPath: `polygon(
          ${Math.random() * 20}% ${Math.random() * 20}%,
          ${80 + Math.random() * 20}% ${Math.random() * 20}%,
          ${80 + Math.random() * 20}% ${80 + Math.random() * 20}%,
          ${Math.random() * 20}% ${80 + Math.random() * 20}%
        )`,
        tx,
        ty,
        rot,
      });
    }

    return pieces;
  }, []);

  return (
    <div className="broken-glass-container">
      {shards.map((s) => (
        <motion.div
          key={s.id}
          className="glass-shard-piece"
          style={{
            left: s.left,
            top: s.top,
            width: s.width,
            height: s.height,
            clipPath: s.clipPath,
          }}
          initial={{
            x: 0,
            y: 0,
            rotate: 0,
            opacity: 0.7,
          }}
          animate={{
            x: s.tx,
            y: s.ty,
            rotate: s.rot,
            opacity: 0,
          }}
          transition={{
            duration: 0.8,
            ease: 'easeOut',
          }}
        />
      ))}
    </div>
  );
}

export default function GameArena({
  email,
  name,
  onLogout,
  onHome,
  onInstruction,
}) {
  const {
    gameState,
    score,
    combo,
    timeLeft,
    targetLogo,
    flyingLogos,
    gameOverReason,
    lastClickPos,
    lastClickColor,
    wrongClickPos,
    comboPopup,
    startGame,
    handleLogoClick,
    resetGame,
  } = useGameLogic();

  const {
    playCorrect,
    playWrong,
    playCombo,
    playTick,
    playGameOver,
    playStart,
  } = useSound();

  const { shakeRef, shake } = useScreenShake();
  const [showLeaderboard, setShowLeaderboard] = useState(false);

  // =========================
  // Correct Click Sound
  // =========================
  useEffect(() => {
    if (!lastClickPos) return;

    playCorrect();
    shake();

    if (combo > 0 && combo % 3 === 0) {
      playCombo(Math.floor(combo / 3));
    }
  }, [
    lastClickPos,
    combo,
    playCorrect,
    playCombo,
    shake,
  ]);

  // =========================
  // Wrong Click Sound
  // =========================
  useEffect(() => {
    if (!wrongClickPos) return;

    playWrong();
    shake(2);
  }, [wrongClickPos, playWrong, shake]);

  // =========================
  // Game Over Sound
  // =========================
  useEffect(() => {
    if (gameState === 'gameover') {
      playGameOver();
    }
  }, [gameState, playGameOver]);

  // =========================
  // Last 5 Seconds Tick
  // =========================
  useEffect(() => {
    if (
      gameState === 'playing' &&
      timeLeft <= 5 &&
      timeLeft > 0
    ) {
      playTick();
    }
  }, [timeLeft, gameState, playTick]);

  // =========================
  // Start Game
  // =========================
  const handleStart = () => {
    playStart();
    startGame();
  };

  return (
    <div className="game-arena-wrapper" ref={shakeRef}>
      {/* =========================
          Leaderboard
      ========================= */}
      <Leaderboard currentEmail={email} />

      {/* =========================
          HUD
      ========================= */}
      {gameState === 'playing' && (
        <HUD
          email={email}
          score={score}
          timeLeft={timeLeft}
          targetLogo={targetLogo}
          combo={combo}
        />
      )}

      {/* =========================
          Game Arena
      ========================= */}
      <div className="game-arena">
        <AnimatePresence>
          {gameState === 'playing' &&
            flyingLogos.map((logo) => (
              <Logo
                key={logo.flyId}
                data={logo}
                onClick={handleLogoClick}
              />
            ))}
        </AnimatePresence>
      </div>

      {/* =========================
          Particle Explosion
      ========================= */}
      {lastClickPos && (
        <ParticleExplosion
          x={lastClickPos.x}
          y={lastClickPos.y}
          color={lastClickColor}
        />
      )}

      {/* =========================
          Combo Popup
      ========================= */}
      <AnimatePresence>
        {comboPopup && (
          <motion.div
            className="combo-popup"
            style={{
              left: comboPopup.x - 40,
              top: comboPopup.y - 40,
            }}
            initial={{
              scale: 0,
              opacity: 0,
              y: 0,
            }}
            animate={{
              scale: 1,
              opacity: 1,
              y: -60,
            }}
            exit={{
              opacity: 0,
              y: -120,
            }}
            transition={{
              duration: 0.5,
            }}
          >
            x{comboPopup.multiplier} COMBO!
          </motion.div>
        )}
      </AnimatePresence>

      {/* =========================
          Wrong Click Effects
      ========================= */}
      {wrongClickPos && (
        <>
          <div className="red-flash-overlay" />
          <BrokenGlass />
        </>
      )}

      {/* =========================
          Start Screen
      ========================= */}


      {gameState === 'idle' && (
        <motion.div
          className="game-start-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.h1
            className="game-start-title"
            initial={{
              y: -40,
              opacity: 0,
            }}
            animate={{
              y: 0,
              opacity: 1,
            }}
            transition={{
              delay: 0.1,
              duration: 0.6,
            }}
          >
            LOGO NINJA
          </motion.h1>

          <motion.p
            className="game-start-subtitle"
            initial={{
              y: 20,
              opacity: 0,
            }}
            animate={{
              y: 0,
              opacity: 1,
            }}
            transition={{
              delay: 0.3,
              duration: 0.5,
            }}
          >
            Slash the correct logo, dodge the rest.
            One wrong click and it's game over!
          </motion.p>


          <motion.div
            className="game-start-instructions"
            initial={{
              y: 20,
              opacity: 0,
            }}
            animate={{
              y: 0,
              opacity: 1,
            }}
            transition={{
              delay: 0.5,
              duration: 0.5,
            }}
          >
            <span>
              🎯 Click ONLY the target logo shown in the HUD
            </span>

            <span>
              💥 Wrong click = Instant Game Over
            </span>

            <span>
              🔥 Build combos for multiplier bonuses
            </span>

            <span>
              ⏱️ 30 seconds to score as high as you can
            </span>
          </motion.div>

          {/* Logo Preview Grid */}
          <motion.div
            className="game-start-logo-grid"
            initial={{
              scale: 0.8,
              opacity: 0,
            }}
            animate={{
              scale: 1,
              opacity: 1,
            }}
            transition={{
              delay: 0.7,
              duration: 0.5,
            }}
          >
            {LOGOS.map((logo, i) => (
              <img
                key={logo.id}
                src={logo.url}
                alt={logo.name}
                style={{
                  animationDelay: `${i * 0.2}s`,
                }}
              />
            ))}
          </motion.div>

          {/* Start Button */}
          <motion.div
            initial={{
              y: 20,
              opacity: 0,
            }}
            animate={{
              y: 0,
              opacity: 1,
            }}
            transition={{
              delay: 0.9,
              duration: 0.5,
            }}
          >
            <GlowButton
              variant="success"
              large
              onClick={handleStart}
            >
              ⚡ START GAME
            </GlowButton>
          </motion.div>
        </motion.div>
      )}

      {/* =========================
          Game Over Screen
      ========================= */}
      {gameState === 'gameover' && (
        <GameOver
          score={score}
          reason={gameOverReason}
          email={email}
          name={name}
          onReplay={handleStart}
          onHome={resetGame}
          onLogout={onLogout}
        />
      )}
    </div>
  );
}