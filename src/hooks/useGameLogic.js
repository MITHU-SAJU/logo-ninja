import { useState, useEffect, useCallback, useRef } from 'react';
import LOGOS from '../utils/logos';

const GAME_DURATION = 30; // seconds
const INITIAL_SPAWN_INTERVAL = 1200; // ms
const MIN_SPAWN_INTERVAL = 400; // ms
const LOGO_LIFETIME = 4000; // ms

let logoIdCounter = 0;

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

function pickRandomTarget(currentId) {
  let next;
  do {
    next = LOGOS[Math.floor(Math.random() * LOGOS.length)];
  } while (next.id === currentId);
  return next;
}

export default function useGameLogic() {
  const [gameState, setGameState] = useState('idle'); // idle | playing | gameover
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [targetLogo, setTargetLogo] = useState(() => LOGOS[Math.floor(Math.random() * LOGOS.length)]);
  const [flyingLogos, setFlyingLogos] = useState([]);
  const [gameOverReason, setGameOverReason] = useState('');
  const [lastClickPos, setLastClickPos] = useState(null);
  const [lastClickColor, setLastClickColor] = useState(null);
  const [wrongClickPos, setWrongClickPos] = useState(null);
  const [comboPopup, setComboPopup] = useState(null);

  const timerRef = useRef(null);
  const spawnRef = useRef(null);
  const cleanupRef = useRef(null);
  const gameStateRef = useRef(gameState);

  useEffect(() => {
    gameStateRef.current = gameState;
  }, [gameState]);

  // -- Spawn a new flying logo --
  const spawnLogo = useCallback(() => {
    // 35% chance to spawn the target logo specifically
    const isTarget = Math.random() < 0.35;
    const logo = isTarget 
      ? targetLogo 
      : LOGOS[Math.floor(Math.random() * LOGOS.length)];
    
    const id = `fly_${logoIdCounter++}`;
    const xPos = randomBetween(5, 85); // % from left
    const speed = randomBetween(2.5, 5); // seconds to cross screen
    const rotation = randomBetween(-180, 180);
    const scale = randomBetween(0.8, 1.3);
    const drift = randomBetween(-60, 60); // px horizontal drift

    setFlyingLogos((prev) => [
      ...prev,
      {
        ...logo,
        flyId: id,
        x: xPos,
        speed,
        rotation,
        scale,
        drift,
        spawnTime: Date.now(),
      },
    ]);
  }, [targetLogo]);

  // -- Remove off-screen logos --
  const cleanupLogos = useCallback(() => {
    const now = Date.now();
    setFlyingLogos((prev) =>
      prev.filter((l) => now - l.spawnTime < LOGO_LIFETIME)
    );
  }, []);

  // -- Start game --
  const startGame = useCallback(() => {
    logoIdCounter = 0;
    setScore(0);
    setCombo(0);
    setTimeLeft(GAME_DURATION);
    setFlyingLogos([]);
    setGameOverReason('');
    setLastClickPos(null);
    setWrongClickPos(null);
    setComboPopup(null);
    setTargetLogo(LOGOS[Math.floor(Math.random() * LOGOS.length)]);
    setGameState('playing');
  }, []);

  // -- End game --
  const resetGame = () => {
    setScore(0);
    setCombo(0);
    setTimeLeft(GAME_DURATION);
    setFlyingLogos([]);
    setGameOverReason('');
    setGameState('idle');
  };
  const endGame = useCallback((reason) => {
    setGameState('gameover');
    setGameOverReason(reason);
    clearInterval(timerRef.current);
    clearInterval(spawnRef.current);
    clearInterval(cleanupRef.current);
  }, []);

  // -- Timer countdown --
  useEffect(() => {
    if (gameState !== 'playing') return;

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          endGame('time');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, [gameState, endGame]);

  // -- Spawn interval (increases difficulty) --
  useEffect(() => {
    if (gameState !== 'playing') return;

    let elapsed = 0;
    const tick = () => {
      if (gameStateRef.current !== 'playing') return;
      spawnLogo();
      elapsed++;
      // Decrease interval over time for difficulty
      const progress = Math.min(elapsed / 40, 1);
      const interval = INITIAL_SPAWN_INTERVAL - progress * (INITIAL_SPAWN_INTERVAL - MIN_SPAWN_INTERVAL);
      spawnRef.current = setTimeout(tick, interval);
    };

    tick();
    return () => clearTimeout(spawnRef.current);
  }, [gameState, spawnLogo]);

  // -- Cleanup interval --
  useEffect(() => {
    if (gameState !== 'playing') return;
    cleanupRef.current = setInterval(cleanupLogos, 500);
    return () => clearInterval(cleanupRef.current);
  }, [gameState, cleanupLogos]);

  // -- Handle logo click --
  const handleLogoClick = useCallback((flyId, logoId, clickX, clickY, logoColor) => {
    if (gameStateRef.current !== 'playing') return;

    if (logoId === targetLogo.id) {
      // CORRECT!
      const newCombo = combo + 1;
      const multiplier = Math.floor(newCombo / 3) + 1;
      const points = 10 * multiplier;
      setScore((prev) => prev + points);
      setCombo(newCombo);
      setLastClickPos({ x: clickX, y: clickY });
      setLastClickColor(logoColor);
      setFlyingLogos((prev) => prev.filter((l) => l.flyId !== flyId));

      // Combo popup
      if (newCombo > 1 && newCombo % 3 === 0) {
        setComboPopup({ multiplier, x: clickX, y: clickY });
        setTimeout(() => setComboPopup(null), 800);
      }

      // New target
      setTargetLogo(pickRandomTarget(targetLogo.id));

      // Clear explosion after 600ms
      setTimeout(() => setLastClickPos(null), 600);
    } else {
      // WRONG — game over!
      setWrongClickPos({ x: clickX, y: clickY });
      endGame('wrong');
    }
  }, [targetLogo, combo, endGame]);

  return {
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
    resetGame,
    endGame,
    handleLogoClick,
  };
}
