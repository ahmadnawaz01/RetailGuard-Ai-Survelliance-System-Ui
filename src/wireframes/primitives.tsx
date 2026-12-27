import type { CSSProperties, ReactNode } from 'react';

/* Pure grayscale palette: #FFFFFF, #F4F4F4, #E5E5E5, #444444, #111111. No colors, shadows, gradients or blur. */

interface WfBoxProps {
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  dashed?: boolean;
  fill?: 'paper' | 'light' | 'white';
}

/** Bordered 1.5px box. Square corners by design (wireframe). */
export function WfBox({ children, className = '', style, dashed = false, fill = 'white' }: WfBoxProps) {
  const bg = fill === 'paper' ? 'bg-[#F4F4F4]' : fill === 'light' ? 'bg-[#E5E5E5]' : 'bg-[#FFFFFF]';
  const border = dashed ? 'border-dashed' : 'border-solid';
  return <div className={`border-[1.5px] ${border} border-[#111111] ${bg} ${className}`} style={style}>{children}</div>;
}

/** Crossed-box X placeholder for CCTV feeds, face snapshots, video players, heatmaps. */
export function WfX({ label, className = '', style }: { label?: string; className?: string; style?: CSSProperties }) {
  return (
    <div className={`relative overflow-hidden border-[1.5px] border-solid border-[#111111] bg-[#F4F4F4] ${className}`} style={style}>
      <svg className="absolute inset-0 block h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 100" aria-hidden="true">
        <line x1="0" y1="0" x2="100" y2="100" stroke="#111111" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        <line x1="100" y1="0" x2="0" y2="100" stroke="#111111" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      </svg>
      {label ? <span className="absolute left-2 top-2 bg-[#FFFFFF] px-1.5 py-0.5 text-[10px] leading-none text-[#111111]">{label}</span> : null}
    </div>
  );
}

/** Bounding-box sketch (YOLO-style) drawn as a dashed 1px rectangle with a label tab. */
export function WfBBox({ label, className = '', style }: { label: string; className?: string; style?: CSSProperties }) {
  return (
    <div className={`absolute border-[1.5px] border-dashed border-[#111111] ${className}`} style={style}>
      <span className="absolute -top-4 left-0 bg-[#FFFFFF] px-1 text-[9px] leading-none text-[#111111]">{label}</span>
    </div>
  );
}

/** Text placeholder line (grey bar). */
export function WfLine({ w = '100%', h = 8, className = '' }: { w?: string | number; h?: number; className?: string }) {
  return <div className={`bg-[#E5E5E5] ${className}`} style={{ width: w, height: h }} />;
}

/** Labelled button: 1.5px border, centered text, no radius. */
export function WfButton({ children, primary = false, className = '', style }: { children: ReactNode; primary?: boolean; className?: string; style?: CSSProperties }) {
  return (
    <div
      className={`flex items-center justify-center border-[1.5px] border-solid border-[#111111] text-[12px] font-semibold text-[#111111] ${primary ? 'bg-[#111111] text-[#FFFFFF]' : 'bg-[#FFFFFF]'} ${className}`}
      style={style}
    >
      {children}
    </div>
  );
}

/** Input field placeholder with its label above. */
export function WfInput({ label, value, className = '', style }: { label: string; value?: string; className?: string; style?: CSSProperties }) {
  return (
    <div className={`flex flex-col gap-1 ${className}`} style={style}>
      <span className="text-[11px] font-semibold text-[#444444]">{label}</span>
      <div className="flex h-10 items-center border-[1.5px] border-solid border-[#111111] bg-[#FFFFFF] px-3 text-[12px] text-[#444444]">{value ?? ''}</div>
    </div>
  );
}

/** Dashboard left sidebar (wireframe): Live, History, Heatmap, Cameras, Guards, Logout. */
export function WfSidebar({ active = 'Live' }: { active?: string }) {
  const items = ['Live', 'History', 'Heatmap', 'Cameras', 'Guards', 'Logout'];
  return (
    <aside className="flex h-full w-[200px] shrink-0 flex-col gap-2 border-r-[1.5px] border-solid border-[#111111] bg-[#F4F4F4] p-5">
      <span className="mb-4 text-[15px] font-bold text-[#111111]">RetailGuard</span>
      {items.map((it) => (
        <div key={it} className={`flex h-10 items-center border-[1.5px] border-solid border-[#111111] px-3 text-[13px] ${it === active ? 'bg-[#111111] font-bold text-[#FFFFFF]' : 'bg-[#FFFFFF] text-[#111111]'}`}>
          {it}
        </div>
      ))}
    </aside>
  );
}

/** Top bar: store code, online count, avatar placeholder. */
export function WfTopBar({ title = 'Live Monitoring' }: { title?: string }) {
  return (
    <header className="flex h-[64px] shrink-0 items-center justify-between border-b-[1.5px] border-solid border-[#111111] bg-[#FFFFFF] px-6">
      <div className="flex flex-col">
        <span className="text-[14px] font-bold text-[#111111]">{title}</span>
        <span className="text-[11px] text-[#444444]">Store #RG-01 · Lahore Mart — Johar Town</span>
      </div>
      <div className="flex items-center gap-4 text-[12px] text-[#111111]">
        <span className="border-[1.5px] border-solid border-[#111111] px-3 py-1">Online 3/4</span>
        <span className="border-[1.5px] border-solid border-[#111111] px-3 py-1">Reconnecting 1</span>
        <div className="flex h-9 w-9 items-center justify-center rounded-full border-[1.5px] border-solid border-[#111111] text-[11px]">TM</div>
      </div>
    </header>
  );
}

/** Spec annotation tag (grayscale note). */
export function WfNote({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <span className={`text-[11px] italic text-[#444444] ${className}`}>{children}</span>;
}

/** Tiny status badge (Online / Reconnecting) in grayscale. */
export function WfBadge({ children, strong = false }: { children: ReactNode; strong?: boolean }) {
  return (
    <span className={`inline-block border-[1.5px] border-solid border-[#111111] px-2 py-0.5 text-[10px] ${strong ? 'bg-[#111111] text-[#FFFFFF]' : 'bg-[#FFFFFF] text-[#111111]'}`}>
      {children}
    </span>
  );
}

/** Mobile bottom tab bar (grayscale). */
export function WfTabBar({ active = 'Duty' }: { active?: string }) {
  const tabs = ['Duty', 'Alerts', 'History', 'Account'];
  return (
    <nav className="absolute bottom-0 left-0 right-0 flex h-[64px] items-stretch border-t-[1.5px] border-solid border-[#111111] bg-[#FFFFFF]">
      {tabs.map((t) => (
        <div key={t} className={`flex flex-1 items-center justify-center text-[11px] ${t === active ? 'bg-[#E5E5E5] font-bold text-[#111111]' : 'text-[#444444]'}`}>
          {t}
        </div>
      ))}
    </nav>
  );
}

/** Mobile status-bar-free header: hamburger placeholder optional. */
export function WfMenuIcon() {
  return (
    <div className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] border-[1.5px] border-solid border-[#111111]" aria-label="Menu">
      <span className="block h-[2px] w-5 bg-[#111111]" />
      <span className="block h-[2px] w-5 bg-[#111111]" />
      <span className="block h-[2px] w-5 bg-[#111111]" />
    </div>
  );
}
