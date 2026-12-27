import { useEffect, useState } from 'react';
import { Command, Menu } from 'lucide-react';

export type NavTarget = 'architecture' | 'features' | 'benchmarks' | 'flow';

const LINKS: { id: NavTarget; label: string }[] = [
  { id: 'architecture', label: 'Architecture' },
  { id: 'features', label: 'Features' },
  { id: 'benchmarks', label: 'Benchmarks' },
  { id: 'flow', label: 'Flow' },
];

interface CyberNavbarProps {
  /** Interactive Mode: transparent at top, glass once scrolled. Static: always glass (Figma-safe). */
  interactive?: boolean;
  /** Mobile variant with hamburger pill. */
  compact?: boolean;
  onNavigate?: (id: NavTarget) => void;
  onRequestPilot?: () => void;
  onOpenDashboard?: () => void;
  width?: number;
}

/** Fixed Cyber Serif navbar. Transparent → bg-black/80 backdrop-blur-md on scroll. */
export default function CyberNavbar({ interactive = false, compact = false, onNavigate, onRequestPilot, onOpenDashboard, width }: CyberNavbarProps) {
  const [scrolled, setScrolled] = useState<boolean>(!interactive);

  useEffect(() => {
    if (!interactive) return;
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [interactive]);

  const barClass = scrolled ? 'bg-black/80 backdrop-blur-md border-b border-white/5' : 'bg-transparent border-b border-transparent';
  const positioning = interactive ? 'fixed' : 'absolute';
  const offset = interactive ? 'top-12' : 'top-0';

  return (
    <header
      className={`${positioning} inset-x-0 ${offset} z-[50] transition-colors duration-500 ${barClass}`}
      style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)', width }}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <div className="logo-spin flex h-9 w-9 cursor-pointer items-center justify-center rounded-2xl bg-white text-[#050505]">
            <Command size={18} aria-hidden="true" />
          </div>
          <span className="cs-display text-2xl text-[#EBEBEB]">RetailGuard</span>
        </div>
        {compact ? (
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#EBEBEB]">
            <Menu size={18} aria-hidden="true" />
          </div>
        ) : (
          <nav className="flex items-center gap-10" aria-label="Primary">
            {LINKS.map((l) =>
              interactive ? (
                <button key={l.id} type="button" onClick={() => onNavigate?.(l.id)} className="link-underline text-sm">
                  {l.label}
                </button>
              ) : (
                <span key={l.id} className="link-underline text-sm">
                  {l.label}
                </span>
              ),
            )}
          </nav>
        )}
        {compact ? null : (
          <div className="flex items-center gap-3">
            {interactive && onOpenDashboard ? (
              <button type="button" onClick={onOpenDashboard} className="link-underline hidden text-sm xl:inline-block">
                Dashboard
              </button>
            ) : null}
            {interactive ? (
              <button type="button" onClick={onRequestPilot} className="btn-solid pulse-glow flex h-11 items-center rounded-full px-6 text-sm font-medium">
                Request Pilot
              </button>
            ) : (
              <span className="btn-solid pulse-glow flex h-11 items-center rounded-full px-6 text-sm font-medium">Request Pilot</span>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
