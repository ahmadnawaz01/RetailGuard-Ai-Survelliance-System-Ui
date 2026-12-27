import { ShieldCheck, Command } from 'lucide-react';
import SpotlightCard from '../components/cyber/SpotlightCard';
import StatusPill from '../components/cyber/StatusPill';
import FaceSnapshotFrame from '../components/cyber/FaceSnapshotFrame';
import MorphingGlows from '../components/cyber/MorphingGlows';

const SWATCHES = [
  { name: 'Primary Background', hex: '#050505', note: 'Dominates every screen', border: true },
  { name: 'Primary Text', hex: '#EBEBEB', note: 'Headlines & values', border: false },
  { name: 'Accent Emerald', hex: '#10B981', note: 'Surgical accent only', border: false },
  { name: 'Urgent / High Risk', hex: '#F43F5E', note: 'Score ≥ 85% micro-accent', border: false },
  { name: 'Reconnecting / Offline', hex: '#F59E0B', note: 'Warning micro-accent', border: false },
];

export function TokenSheet() {
  return (
    <div className="relative flex h-full w-full flex-col gap-8 overflow-hidden bg-[#050505] p-14">
      <MorphingGlows />
      <div className="relative z-[2] flex items-end justify-between">
        <div className="flex flex-col gap-2">
          <span className="cs-meta text-[10px] text-white/40">HF-00 · Cyber Serif · Token &amp; Component Sheet</span>
          <h1 className="cs-display text-6xl leading-none text-[#EBEBEB]">Design <span className="cs-italic-accent">tokens</span></h1>
        </div>
        <span className="cs-meta text-[9px] text-white/40">#050505 dominates · #10B981 surgical only</span>
      </div>

      <div className="relative z-[2] grid grid-cols-5 gap-4">
        {SWATCHES.map((s) => (
          <div key={s.hex} className="glass flex flex-col gap-3 p-4">
            <div className="h-20 rounded-2xl" style={{ background: s.hex, border: s.border ? '1px solid rgba(255,255,255,0.1)' : 'none' }} />
            <span className="text-xs text-[#EBEBEB]">{s.name}</span>
            <span className="cs-num cs-meta text-[9px] text-white/50">{s.hex}</span>
            <span className="text-[11px] text-white/40">{s.note}</span>
          </div>
        ))}
      </div>

      <div className="relative z-[2] grid grid-cols-[1.2fr_1fr_1fr] gap-6">
        <div className="glass flex flex-col gap-5 p-8">
          <span className="cs-meta text-[9px] text-white/40">Type specimen</span>
          <span className="cs-display text-[100px] leading-[0.9] tracking-tighter text-[#EBEBEB]">Aa<span className="cs-italic-accent">g</span></span>
          <span className="text-sm text-[#EBEBEB]">Newsreader 200–800 · display headings, italic accent word</span>
          <span className="text-sm font-light text-white/50">Inter 300 / 400 / 500 · body &amp; UI copy in white/50, tabular figures for 91% · 14:32 · 18 FPS</span>
          <span className="cs-meta text-[10px] text-white/60">Space Grotesk · 10px · uppercase · 0.2em tracking</span>
        </div>
        <div className="flex flex-col gap-6">
          <SpotlightCard static className="flex flex-col gap-3 p-7">
            <span className="cs-meta text-[9px] text-white/40">Glass card · shimmer + spotlight</span>
            <span className="text-sm text-white/50">rgba(255,255,255,0.02) · blur 12px · 1px border 10%</span>
          </SpotlightCard>
          <div className="glass flex flex-col gap-3 p-7">
            <span className="cs-meta text-[9px] text-white/40">Table hairline</span>
            <div className="hairline-row py-2 text-sm text-white/60">Row divider · rgba(255,255,255,0.05)</div>
            <div className="hairline-row py-2 text-sm text-white/60">Radius · rounded-3xl (cards)</div>
          </div>
        </div>
        <div className="flex flex-col gap-6">
          <div className="glass flex flex-col gap-5 p-7">
            <span className="cs-meta text-[9px] text-white/40">Buttons</span>
            <div className="flex flex-wrap items-center gap-3">
              <span className="btn-solid flex h-11 items-center rounded-full px-6 text-sm font-medium">Solid + glow</span>
              <span className="btn-ghost flex h-11 items-center rounded-full px-6 text-sm">Ghost pill</span>
              <span className="btn-solid pulse-glow flex h-11 items-center rounded-full px-6 text-sm font-medium">Pulse-glow</span>
            </div>
            <div className="flex items-center gap-6">
              <span className="link-underline is-active text-sm">Emerald underline (active)</span>
              <span className="link-underline text-sm">Link hover</span>
            </div>
          </div>
          <div className="glass flex flex-col gap-4 p-7">
            <span className="cs-meta text-[9px] text-white/40">Status pills</span>
            <div className="flex flex-wrap gap-2">
              <StatusPill tone="urgent">Urgent ≥85%</StatusPill>
              <StatusPill tone="warning">Reconnecting</StatusPill>
              <StatusPill tone="online">Online · Synced</StatusPill>
              <StatusPill tone="neutral">Dismissed</StatusPill>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-[2] grid grid-cols-[1fr_1fr_1fr] gap-6">
        <div className="glass flex flex-col gap-4 p-7">
          <span className="cs-meta text-[9px] text-white/40">Privacy snapshot label</span>
          <FaceSnapshotFrame width="100%" height={170} showFallback />
        </div>
        <div className="glass flex flex-col gap-4 p-7">
          <span className="cs-meta text-[9px] text-white/40">Radius spec</span>
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-4"><div className="h-14 w-24 rounded-3xl border border-white/20" /><span className="text-sm text-white/60">rounded-3xl · 24px · cards / panels</span></div>
            <div className="flex items-center gap-4"><div className="h-14 w-24 rounded-2xl border border-white/20" /><span className="text-sm text-white/60">rounded-2xl · 16px · icon &amp; video wells</span></div>
            <div className="flex items-center gap-4"><div className="h-14 w-24 rounded-full border border-white/20" /><span className="text-sm text-white/60">rounded-full · buttons, inputs, chips</span></div>
          </div>
        </div>
        <div className="glass flex flex-col gap-4 p-7">
          <span className="cs-meta text-[9px] text-white/40">Logo command mark</span>
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#050505]"><Command size={22} aria-hidden="true" /></div>
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 text-[#EBEBEB]"><ShieldCheck size={22} aria-hidden="true" /></div>
            <span className="text-sm text-white/50">Rotates 360° on hover · Command icon</span>
          </div>
        </div>
      </div>
    </div>
  );
}
