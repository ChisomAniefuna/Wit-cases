import { useEffect, useRef } from 'react';

const TICK_MS = 1000;
const FLUSH_MS = 5000;

/**
 * Counts time while `running` and the page is visible, and hands it to `onElapsed` in chunks
 * (every few seconds, when the page is hidden, and on unmount). Background tabs do not count.
 */
export function useActiveClock(running: boolean, onElapsed: (ms: number) => void): void {
  const cb = useRef(onElapsed);
  cb.current = onElapsed;

  useEffect(() => {
    if (!running) return;
    let pending = 0;
    let last = Date.now();
    const visible = () => typeof document === 'undefined' || document.visibilityState !== 'hidden';
    const flush = () => { if (pending > 0) { const ms = pending; pending = 0; cb.current(ms); } };
    const tick = () => {
      const now = Date.now();
      const step = now - last;
      last = now;
      if (visible() && step > 0 && step <= TICK_MS * 5) pending += step;
      if (pending >= FLUSH_MS) flush();
    };
    const onVisibility = () => { tick(); if (!visible()) flush(); };
    const id = setInterval(tick, TICK_MS);
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('pagehide', flush);
    return () => {
      clearInterval(id);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pagehide', flush);
      tick();
      flush();
    };
  }, [running]);
}
