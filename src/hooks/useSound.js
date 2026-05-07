import { useRef, useCallback } from 'react';

// All sounds are generated with the Web Audio API — no external files needed.
export default function useSound() {
  const ctxRef = useRef(null);

  const getCtx = useCallback(() => {
    if (!ctxRef.current) {
      ctxRef.current = new (window.AudioContext || window.webkitAudioContext)();
    }
    return ctxRef.current;
  }, []);

  // Generic oscillator helper
  const playTone = useCallback((freq, type = 'sine', duration = 0.15, vol = 0.15) => {
    try {
      const ctx = getCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(vol, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + duration);
    } catch {
      // ignore audio errors
    }
  }, [getCtx]);

  const playCorrect = useCallback(() => {
    playTone(880, 'sine', 0.12, 0.12);
    setTimeout(() => playTone(1100, 'sine', 0.1, 0.1), 60);
    setTimeout(() => playTone(1320, 'sine', 0.15, 0.08), 120);
  }, [playTone]);

  const playWrong = useCallback(() => {
    playTone(150, 'sawtooth', 0.4, 0.2);
    setTimeout(() => playTone(100, 'square', 0.5, 0.15), 100);
  }, [playTone]);

  const playCombo = useCallback((level = 1) => {
    const base = 600 + level * 100;
    playTone(base, 'sine', 0.1, 0.1);
    setTimeout(() => playTone(base + 200, 'sine', 0.1, 0.1), 80);
    setTimeout(() => playTone(base + 400, 'triangle', 0.15, 0.1), 160);
    setTimeout(() => playTone(base + 600, 'triangle', 0.2, 0.08), 240);
  }, [playTone]);

  const playTick = useCallback(() => {
    playTone(1000, 'square', 0.05, 0.08);
  }, [playTone]);

  const playGameOver = useCallback(() => {
    playTone(400, 'sawtooth', 0.3, 0.2);
    setTimeout(() => playTone(300, 'sawtooth', 0.3, 0.18), 200);
    setTimeout(() => playTone(200, 'sawtooth', 0.4, 0.15), 400);
    setTimeout(() => playTone(100, 'sawtooth', 0.6, 0.12), 600);
  }, [playTone]);

  const playHover = useCallback(() => {
    playTone(600, 'sine', 0.06, 0.04);
  }, [playTone]);

  const playStart = useCallback(() => {
    playTone(523, 'sine', 0.1, 0.1);
    setTimeout(() => playTone(659, 'sine', 0.1, 0.1), 100);
    setTimeout(() => playTone(784, 'sine', 0.1, 0.1), 200);
    setTimeout(() => playTone(1047, 'triangle', 0.2, 0.12), 300);
  }, [playTone]);

  return { playCorrect, playWrong, playCombo, playTick, playGameOver, playHover, playStart };
}
