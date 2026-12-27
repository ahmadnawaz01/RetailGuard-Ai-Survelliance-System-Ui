import type { CSSProperties, MouseEvent, ReactNode } from 'react';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  /** Skip the cursor tracking handler (used in static Gallery frames). */
  static?: boolean;
}

/**
 * Cyber Serif glass card with shimmer border (::after) and spotlight cursor (::before).
 * Updates --mouse-x / --mouse-y from getBoundingClientRect() on every move.
 */
export default function SpotlightCard({ children, className = '', style, static: isStatic = false }: SpotlightCardProps) {
  const handleMove = (event: MouseEvent<HTMLDivElement>) => {
    if (isStatic) return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--mouse-x', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--mouse-y', `${event.clientY - rect.top}px`);
  };

  return (
    <div onMouseMove={handleMove} className={`cyber-card ${className}`} style={style}>
      {children}
    </div>
  );
}
