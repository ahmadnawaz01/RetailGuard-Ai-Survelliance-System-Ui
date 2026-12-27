import { useEffect, useRef, useState } from 'react';
import { useStaticMode } from './useStaticMode';

/**
 * Scroll reveal: returns a ref and a `visible` flag that flips once the element enters the viewport.
 * In Gallery (static) mode or when `settleImmediately` is set, the element is visible from the start.
 */
export function useRevealOnScroll<T extends HTMLElement = HTMLDivElement>(settleImmediately = false) {
  const isStatic = useStaticMode();
  const settled = settleImmediately || isStatic;
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState<boolean>(settled);

  useEffect(() => {
    if (settled) {
      setVisible(true);
      return;
    }
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [settled]);

  return { ref, visible: settled || visible };
}
