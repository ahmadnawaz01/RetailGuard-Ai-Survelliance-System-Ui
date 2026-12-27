import type { CSSProperties, ReactNode } from 'react';
import { useRevealOnScroll } from '../../hooks/useRevealOnScroll';

interface RevealProps {
  children: ReactNode;
  delayMs?: number;
  className?: string;
}

/** Staggered upward scroll reveal wrapper (cubic-bezier 0.16, 1, 0.3, 1). */
export default function Reveal({ children, delayMs = 0, className = '' }: RevealProps) {
  const { ref, visible } = useRevealOnScroll<HTMLDivElement>();
  const style = { '--reveal-delay': `${delayMs}ms` } as CSSProperties;
  return (
    <div ref={ref} style={style} className={`reveal ${visible ? 'is-visible' : ''} ${className}`}>
      {children}
    </div>
  );
}
