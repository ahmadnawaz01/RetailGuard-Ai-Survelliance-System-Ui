import { useEffect, useState } from 'react';
import { useStaticMode } from './useStaticMode';

/**
 * Animates a number from 0 to `target` using an ease-out curve.
 * When `settleImmediately` is true (or the caller sits inside a static Gallery frame)
 * the final value is returned on the very first render.
 */
export function useCountUp(target: number, duration = 1400, settleImmediately = false): number {
  const isStatic = useStaticMode();
  const settled = settleImmediately || isStatic;
  const [value, setValue] = useState<number>(settled ? target : 0);

  useEffect(() => {
    if (settled) {
      setValue(target);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 4);
      setValue(Math.round(target * eased));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, duration, settled]);

  return settled ? target : value;
}
