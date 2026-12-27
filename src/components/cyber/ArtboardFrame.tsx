import type { ReactNode } from 'react';
import { StaticModeContext } from '../../hooks/useStaticMode';

interface ArtboardFrameProps {
  /** Exact Figma frame name, e.g. "HF-02 · Live Monitoring Grid". */
  frameName: string;
  /** Bold ID shown above the frame, e.g. "HF-02". */
  id: string;
  /** Role label, e.g. "Web Dashboard · Admin & Manager". */
  role: string;
  width: 1440 | 1280 | 390 | 2400;
  height: number;
  children: ReactNode;
  /** Background of the artboard itself. */
  background?: string;
  className?: string;
  /** Tailwind text classes for the external label (dark text on white wireframes). */
  labelClass?: string;
  /** Tailwind text classes for the sub label. */
  subLabelClass?: string;
}

/**
 * Fixed-size Figma artboard. Frame is shrink-0 with exact pixel dimensions and a clean external
 * label above it so flexbox never squishes or clips the screen. Provides static mode to children.
 */
export default function ArtboardFrame({ frameName, id, role, width, height, children, background = '#050505', className = '', labelClass = 'text-white/80', subLabelClass = 'text-white/40' }: ArtboardFrameProps) {
  return (
    <div className="flex shrink-0 flex-col" style={{ width }}>
      <div className="mb-4 flex flex-col gap-1" data-figma-label="true">
        <span className={`cs-meta text-[11px] ${labelClass}`}>
          {id} · {role}
        </span>
        <span className={`cs-meta text-[10px] ${subLabelClass}`}>
          {frameName} · {width}×{height}
        </span>
      </div>
      <StaticModeContext.Provider value={true}>
        <div
          data-figma-frame={frameName}
          className={`artboard-static relative shrink-0 overflow-hidden ${className}`}
          style={{ width, height, minWidth: width, minHeight: height, maxWidth: width, maxHeight: height, background }}
        >
          {children}
        </div>
      </StaticModeContext.Provider>
    </div>
  );
}
