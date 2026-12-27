import type { ReactNode } from 'react';
import { Activity, Camera, Clock3, Flame, LogOut, ShieldCheck } from 'lucide-react';
import StatusPill, { type PillTone } from '../components/cyber/StatusPill';
import type { Incident, IncidentStatus } from '../data/mockData';

export type DashTab = 'live' | 'history' | 'heatmap' | 'cameras' | 'guards';

export const DASH_TABS: { id: DashTab; label: string; icon: typeof Activity }[] = [
  { id: 'live', label: 'Live', icon: Activity },
  { id: 'history', label: 'History', icon: Clock3 },
  { id: 'heatmap', label: 'Heatmap', icon: Flame },
  { id: 'cameras', label: 'Cameras', icon: Camera },
  { id: 'guards', label: 'Guards', icon: ShieldCheck },
];

/** Maps an incident status to a restrained micro-accent pill tone. */
export function statusTone(status: IncidentStatus): PillTone {
  switch (status) {
    case 'Pending Review':
      return 'urgent';
    case 'Acknowledged':
      return 'online';
    case 'Historical Sync':
      return 'accent';
    default:
      return 'neutral';
  }
}

export function scoreTone(score: number): PillTone {
  return score >= 85 ? 'urgent' : 'neutral';
}

export function StatusChip({ status }: { status: IncidentStatus }) {
  return <StatusPill tone={statusTone(status)}>{status}</StatusPill>;
}

interface ScoreGaugeProps {
  value: number;
  size?: number;
  label?: string;
}

/** Radial suspicion gauge built from one SVG ring (no canvas, no blur). */
export function ScoreGauge({ value, size = 168, label = 'Suspicion' }: ScoreGaugeProps) {
  const r = 70;
  const c = 2 * Math.PI * r;
  const offset = c - (Math.min(100, Math.max(0, value)) / 100) * c;
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg viewBox="0 0 180 180" width={size} height={size} role="img" aria-label={`${label} ${value} percent`}>
        <circle cx="90" cy="90" r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="6" />
        <circle
          cx="90"
          cy="90"
          r={r}
          fill="none"
          stroke="#10B981"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          transform="rotate(-90 90 90)"
        />
        <circle cx="90" cy="90" r="54" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="cs-display cs-num text-5xl text-[#EBEBEB]">{value}%</span>
        <span className="cs-meta mt-1 text-[9px] text-white/40">{label}</span>
      </div>
    </div>
  );
}

interface SidebarProps {
  active: DashTab;
  onSelect?: (tab: DashTab) => void;
  interactive?: boolean;
}

/** Slim glass left sidebar with emerald active dot + underline on the current link. */
export function DashboardSidebar({ active, onSelect, interactive = false }: SidebarProps) {
  return (
    <aside className="glass flex h-full w-[232px] shrink-0 flex-col justify-between p-6">
      <div className="flex flex-col gap-8">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-white text-[#050505]">
            <ShieldCheck size={18} aria-hidden="true" />
          </div>
          <div className="flex flex-col">
            <span className="cs-display text-xl text-[#EBEBEB]">RetailGuard</span>
            <span className="cs-meta text-[9px] text-white/40">Admin Console</span>
          </div>
        </div>
        <nav className="flex flex-col gap-1">
          {DASH_TABS.map((tab) => {
            const isActive = tab.id === active;
            const Icon = tab.icon;
            const content = (
              <>
                <span className={`inline-block h-1.5 w-1.5 rounded-full ${isActive ? 'bg-[#10B981]' : 'bg-transparent'}`} aria-hidden="true" />
                <Icon size={16} aria-hidden="true" />
                <span className="text-sm">{tab.label}</span>
              </>
            );
            const cls = `link-underline flex items-center gap-3 py-2.5 ${isActive ? 'is-active text-[#EBEBEB]' : 'text-white/50'}`;
            return interactive ? (
              <button key={tab.id} type="button" onClick={() => onSelect?.(tab.id)} className={`${cls} w-full text-left`}>
                {content}
              </button>
            ) : (
              <div key={tab.id} className={cls}>
                {content}
              </div>
            );
          })}
        </nav>
      </div>
      <div className="flex items-center gap-3 text-white/50">
        <LogOut size={16} aria-hidden="true" />
        <span className="text-sm">Logout</span>
      </div>
    </aside>
  );
}

interface TopStripProps {
  online: number;
  total: number;
  reconnecting: number;
  avgMs?: number;
  title?: string;
}

/** Top glass strip: store code, camera health counters, average delivery, avatar. */
export function DashboardTopStrip({ online, total, reconnecting, avgMs = 1380, title = 'Live Monitoring' }: TopStripProps) {
  return (
    <header className="glass flex h-[76px] shrink-0 items-center justify-between px-8">
      <div className="flex flex-col">
        <span className="cs-meta text-[9px] text-white/40">{title}</span>
        <span className="cs-display text-2xl text-[#EBEBEB]">Store #RG-01 · Johar Town</span>
      </div>
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2 text-sm text-white/60">
          <span className="dot-ping inline-block h-1.5 w-1.5 rounded-full bg-[#10B981]" aria-hidden="true" />
          <span className="cs-num">{online}/{total}</span> Online
        </div>
        <div className="flex items-center gap-2 text-sm text-white/60">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#F59E0B]" aria-hidden="true" />
          <span className="cs-num">{reconnecting}</span> Reconnecting
        </div>
        <div className="cs-meta cs-num rounded-full border border-white/10 px-3 py-1.5 text-[9px] text-white/60">
          Avg delivery · {avgMs.toLocaleString('en-US')} ms
        </div>
        <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-xs text-white/80">TM</div>
      </div>
    </header>
  );
}

/** Dark architectural card wrapper used across dashboard panels. */
export function Panel({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <section className={`glass ${className}`}>{children}</section>;
}

/** Hairline table row helper. */
export function HeadCell({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`cs-meta px-4 py-3 text-[10px] text-white/40 ${className}`}>{children}</div>;
}

/** Find an incident by id, typed-safe. */
export function findIncident(list: Incident[], id: string): Incident | undefined {
  return list.find((i) => i.id === id);
}
