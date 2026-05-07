import { useRef, useCallback } from 'react';

export default function useScreenShake() {
  const ref = useRef(null);

  const shake = useCallback((intensity = 1) => {
    const el = ref.current;
    if (!el) return;
    el.style.animation = 'none';
    // Force reflow
    void el.offsetHeight;
    el.style.animation = `shake ${0.3 * intensity}s ease-out`;
    setTimeout(() => {
      if (el) el.style.animation = 'none';
    }, 300 * intensity);
  }, []);

  return { shakeRef: ref, shake };
}
