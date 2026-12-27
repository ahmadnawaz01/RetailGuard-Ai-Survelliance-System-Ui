import type { ReactNode } from 'react';

export type SceneVariant = 'aisle' | 'electronics' | 'pharmacy' | 'checkout';

interface SimulatedCCTVFrameProps {
  camId: string;
  zone: string;
  fps: number;
  online: boolean;
  variant?: SceneVariant;
  /** Show YOLOv8 bounding boxes and MediaPipe skeletal overlays. */
  overlays?: boolean;
  /** Suspicion score shown on the highlighted track (the box turns urgent at >= 85). */
  score?: number;
  className?: string;
  aspect?: string;
  children?: ReactNode;
}

const SHELF_FILL: Record<SceneVariant, string[]> = {
  aisle: ['#232323', '#2c2c2c', '#1d2421', '#303030', '#262626'],
  electronics: ['#1f2328', '#2a2e35', '#30353d', '#23272d', '#1a1d22'],
  pharmacy: ['#202a26', '#2a3430', '#242b29', '#2e3733', '#1c2421'],
  checkout: ['#262626', '#303030', '#222222', '#2b2b2b', '#1e1e1e'],
};

/** Crisp inline-SVG supermarket scene. No filters, no blur, no fog overlay on the pixels. */
function Scene({ variant, overlays, score }: { variant: SceneVariant; overlays: boolean; score: number }) {
  const fills = SHELF_FILL[variant];
  const shelves: JSX.Element[] = [];
  for (let row = 0; row < 3; row += 1) {
    const y = 70 + row * 62;
    shelves.push(<rect key={`shelf-${row}`} x="40" y={y} width="560" height="8" fill="#3a3a3a" />);
    for (let i = 0; i < 16; i += 1) {
      const h = 14 + ((i * 7 + row * 5) % 12);
      shelves.push(
        <rect key={`p-${row}-${i}`} x={52 + i * 34} y={y - h} width={22} height={h} fill={fills[(i + row) % fills.length]} stroke="rgba(255,255,255,0.05)" strokeWidth="1" />,
      );
    }
  }

  return (
    <svg viewBox="0 0 640 360" className="absolute inset-0 block h-full w-full" role="img" aria-label={`Simulated CCTV scene, ${variant}`}>
      <rect width="640" height="360" fill="#080808" />
      {/* ceiling light strips */}
      {[110, 260, 410, 560].map((x) => (
        <rect key={`light-${x}`} x={x - 40} y="14" width="80" height="4" fill="#2b2b2b" />
      ))}
      {/* back wall + floor perspective */}
      <rect x="0" y="0" width="640" height="210" fill="#0d0d0d" />
      <polygon points="0,210 640,210 640,360 0,360" fill="#111111" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <line key={`fl-${i}`} x1={80 * i} y1="360" x2={320 + (i - 4) * 40} y2="210" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
      ))}
      {shelves}
      {variant === 'checkout' ? <rect x="250" y="250" width="200" height="30" fill="#1b1b1b" stroke="#333" strokeWidth="1" /> : null}
      {variant === 'pharmacy' ? <rect x="500" y="200" width="110" height="20" fill="#1d2623" stroke="#2f3d37" strokeWidth="1" /> : null}

      {/* shoppers */}
      <Shopper cx={210} baseY={318} scale={1.5} tone="#2a2a2a" suspect={false} overlays={false} />
      <Shopper cx={430} baseY={300} scale={1.2} tone="#262626" suspect={false} overlays={false} />
      <Shopper cx={300} baseY={340} scale={1.85} tone="#303030" suspect overlays={overlays} score={score} />
    </svg>
  );
}

interface ShopperProps {
  cx: number;
  baseY: number;
  scale: number;
  tone: string;
  suspect: boolean;
  overlays: boolean;
  score?: number;
}

/** Stick-figure body with fixed joint geometry; MediaPipe joints drawn only for the tracked suspect. */
function Shopper({ cx, baseY, scale, tone, suspect, overlays, score = 0 }: ShopperProps) {
  const j = {
    head: [0, -100],
    neck: [0, -86],
    shL: [-14, -80], shR: [14, -80],
    elL: [-22, -56], elR: [22, -54],
    wrL: [-18, -34], wrR: [12, -48],
    hipL: [-8, -52], hipR: [8, -52],
    knL: [-10, -24], knR: [10, -24],
    anL: [-12, 0], anR: [12, 0],
  } as const;
  const p = (k: keyof typeof j) => `${j[k][0]},${j[k][1]}`;

  // Local units: the <g> is already scaled, so 1 local unit = `scale` px. k keeps strokes/text at a constant pixel size.
  const k = 1 / scale;

  return (
    <g transform={`translate(${cx} ${baseY}) scale(${scale})`}>
      <g stroke={tone} strokeWidth="6" strokeLinecap="round" fill="none">
        <line x1={j.shL[0]} y1={j.shL[1]} x2={j.elL[0]} y2={j.elL[1]} />
        <line x1={j.elL[0]} y1={j.elL[1]} x2={j.wrL[0]} y2={j.wrL[1]} />
        <line x1={j.shR[0]} y1={j.shR[1]} x2={j.elR[0]} y2={j.elR[1]} />
        <line x1={j.elR[0]} y1={j.elR[1]} x2={j.wrR[0]} y2={j.wrR[1]} />
        <line x1={j.hipL[0]} y1={j.hipL[1]} x2={j.knL[0]} y2={j.knL[1]} />
        <line x1={j.knL[0]} y1={j.knL[1]} x2={j.anL[0]} y2={j.anL[1]} />
        <line x1={j.hipR[0]} y1={j.hipR[1]} x2={j.knR[0]} y2={j.knR[1]} />
        <line x1={j.knR[0]} y1={j.knR[1]} x2={j.anR[0]} y2={j.anR[1]} />
      </g>
      <polygon points={`${p('shL')} ${p('shR')} ${p('hipR')} ${p('hipL')}`} fill={tone} stroke="#3d3d3d" strokeWidth="1" />
      <circle cx={j.head[0]} cy={j.head[1]} r="11" fill="#1a1a1a" stroke="#444" strokeWidth="1" />

      {suspect && overlays ? (
        <>
          {/* YOLOv8 bounding box + label chip */}
          <rect x={-34} y={-118} width={68} height={122} fill="none" stroke="#F43F5E" strokeWidth={1.2 * k} />
          <rect x={-34} y={-118 - 14 * k} width={118 * k} height={14 * k} fill="#050505" stroke="#F43F5E" strokeWidth={0.8 * k} />
          <text x={-34 + 4 * k} y={-118 - 4 * k} fontSize={9 * k} fill="#EBEBEB" fontFamily="Space Grotesk, sans-serif">
            {`person · TRK-14 · ${score}%`}
          </text>
          {/* MediaPipe Pose skeleton: wrists, elbows, hips (emphasised) */}
          <g stroke="#10B981" strokeWidth={1.6 * k} fill="none" strokeLinecap="round">
            <polyline points={`${p('shL')} ${p('elL')} ${p('wrL')}`} />
            <polyline points={`${p('shR')} ${p('elR')} ${p('wrR')}`} />
            <polyline points={`${p('hipL')} ${p('hipR')}`} />
            <line x1={j.shL[0]} y1={j.shL[1]} x2={j.shR[0]} y2={j.shR[1]} />
            <polyline points={`${p('hipL')} ${p('knL')} ${p('anL')}`} />
            <polyline points={`${p('hipR')} ${p('knR')} ${p('anR')}`} />
          </g>
          <g fill="#10B981">
            {(['elL', 'elR', 'wrL', 'wrR', 'hipL', 'hipR'] as const).map((joint) => (
              <circle key={joint} cx={j[joint][0]} cy={j[joint][1]} r={2.6 * k} />
            ))}
          </g>
        </>
      ) : null}
    </g>
  );
}

/** Razor-sharp dark CCTV tile: inline SVG scene + HTML camera label chips. */
export default function SimulatedCCTVFrame({ camId, zone, fps, online, variant = 'aisle', overlays = true, score = 91, className = '', aspect = '16 / 9', children }: SimulatedCCTVFrameProps) {
  return (
    <div className={`relative overflow-hidden rounded-2xl border border-white/10 bg-[#080808] ${className}`} style={{ aspectRatio: aspect }}>
      <Scene variant={variant} overlays={overlays && online} score={score} />
      <div className="absolute left-3 top-3 flex items-center gap-2">
        <span className="cs-meta rounded-full border border-white/10 bg-black/70 px-2.5 py-1 text-[9px] text-white/80">{camId}</span>
        <span className="cs-meta rounded-full border border-white/10 bg-black/70 px-2.5 py-1 text-[9px] text-white/50">{zone}</span>
      </div>
      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
        <span className="cs-meta cs-num text-[9px] text-white/50">{online ? `${fps} FPS · YOLOv8 · ByteTrack` : 'NO SIGNAL · RECONNECTING'}</span>
        <span className={`cs-meta flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[9px] ${online ? 'border-[#10B981]/40 text-[#10B981]' : 'border-[#F59E0B]/40 text-[#F59E0B]'}`}>
          <span className={`inline-block h-1.5 w-1.5 rounded-full ${online ? 'bg-[#10B981]' : 'bg-[#F59E0B]'}`} aria-hidden="true" />
          {online ? 'Online' : 'Reconnecting'}
        </span>
      </div>
      {children}
    </div>
  );
}
