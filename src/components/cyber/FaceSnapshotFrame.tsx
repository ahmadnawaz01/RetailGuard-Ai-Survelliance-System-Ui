import { PRIVACY_FALLBACK, PRIVACY_LABEL } from '../../data/mockData';

interface FaceSnapshotFrameProps {
  width?: number | string;
  height?: number;
  /** Shows the upper-body crop note under the snapshot well. */
  showFallback?: boolean;
  caption?: string;
  className?: string;
}

/**
 * Event-Triggered Face Snapshot well. Pure SVG silhouette (no real person, no identity matching),
 * razor-sharp with no blur or fog overlay on the pixels.
 */
export default function FaceSnapshotFrame({ width = '100%', height = 200, showFallback = true, caption, className = '' }: FaceSnapshotFrameProps) {
  return (
    <figure className={`m-0 flex flex-col gap-2 ${className}`} style={{ width }}>
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0a0a0a]" style={{ height }}>
        <svg viewBox="0 0 200 240" preserveAspectRatio="xMidYMid slice" className="block h-full w-full" role="img" aria-label="Face snapshot silhouette, human review only">
          <rect width="200" height="240" fill="#0b0b0b" />
          <path d="M-10 250 Q 20 170 100 168 Q 180 170 210 250 Z" fill="#161616" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
          <path d="M70 160 L 70 185 Q 100 200 130 185 L 130 160 Z" fill="#1b1b1b" />
          <ellipse cx="100" cy="108" rx="40" ry="50" fill="#1f1f1f" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
          <path d="M60 104 Q 58 56 100 54 Q 142 56 140 104 Q 130 74 100 72 Q 70 74 60 104 Z" fill="#101010" />
          <path d="M92 126 Q 100 130 108 126" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
          <rect x="0" y="0" width="200" height="240" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
        </svg>
        <span className="cs-meta absolute left-3 top-3 rounded-full border border-white/10 bg-black/60 px-2.5 py-1 text-[9px] text-white/60">
          Upper body crop
        </span>
      </div>
      <figcaption className="flex flex-col gap-1">
        <span className="cs-meta text-[9px] text-[#10B981]">{caption ?? PRIVACY_LABEL}</span>
        {showFallback ? <span className="text-[11px] text-white/40">{PRIVACY_FALLBACK}</span> : null}
      </figcaption>
    </figure>
  );
}
