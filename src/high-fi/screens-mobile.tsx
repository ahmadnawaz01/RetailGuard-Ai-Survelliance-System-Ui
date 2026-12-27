import { BellRing, CircleCheck, Clock3, House, Settings, ShieldCheck, Vibrate, X, KeyRound, Mail } from 'lucide-react';
import FaceSnapshotFrame from '../components/cyber/FaceSnapshotFrame';
import MorphingGlows from '../components/cyber/MorphingGlows';
import SpotlightCard from '../components/cyber/SpotlightCard';
import { INCIDENTS, LINK_REMAINING_SECONDS, formatMMSS, type Incident, type IncidentStatus } from '../data/mockData';
import { StatusChip } from './shared';
import { ClipPlayer } from './screens-web';

/** Shared bottom navigation (slim floating glass bar). */
export function GuardBottomNav({ active = 'home' }: { active?: 'home' | 'alerts' | 'history' | 'settings' }) {
  const items = [
    { id: 'home', label: 'Duty', icon: House },
    { id: 'alerts', label: 'Alerts', icon: BellRing },
    { id: 'history', label: 'History', icon: Clock3 },
    { id: 'settings', label: 'Account', icon: Settings },
  ] as const;
  return (
    <nav className="glass absolute bottom-5 left-5 right-5 z-[5] flex h-16 items-center justify-around px-3" aria-label="Guard navigation">
      {items.map((it) => {
        const Icon = it.icon;
        const isActive = it.id === active;
        return (
          <div key={it.id} className={`flex flex-col items-center gap-1 ${isActive ? 'text-[#EBEBEB]' : 'text-white/40'}`}>
            <Icon size={18} aria-hidden="true" />
            <span className="cs-meta text-[8px]">{it.label}</span>
            {isActive ? <span className="h-px w-6 bg-[#10B981]" aria-hidden="true" /> : null}
          </div>
        );
      })}
    </nav>
  );
}

/* ------------------------------------------------------------------ HF-07 */
export function HFGuardLoginScreen() {
  return (
    <div className="relative flex h-full w-full flex-col justify-center overflow-hidden bg-[#050505] px-6">
      <MorphingGlows />
      <SpotlightCard static className="relative z-[2] flex flex-col gap-7 p-8">
        <div className="flex flex-col items-center gap-4">
          <div className="logo-spin flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-[#050505]">
            <ShieldCheck size={26} aria-hidden="true" />
          </div>
          <span className="cs-display text-3xl text-[#EBEBEB]">Guard <span className="cs-italic-accent">Duty</span></span>
          <span className="cs-meta text-[9px] text-white/40">RetailGuard · Security Guard</span>
        </div>
        <div className="flex flex-col gap-3">
          <label className="flex h-12 items-center gap-3 rounded-full border border-white/10 px-5 text-sm text-white/50">
            <Mail size={15} aria-hidden="true" /> bilal.raza@lahoremart.pk
          </label>
          <label className="flex h-12 items-center gap-3 rounded-full border border-white/10 px-5 text-sm text-white/40">
            <KeyRound size={15} aria-hidden="true" /> ••••••••••
          </label>
        </div>
        <button type="button" className="btn-solid pulse-glow flex h-12 w-full items-center justify-center rounded-full text-sm font-medium">Sign In</button>
        <span className="cs-meta text-center text-[9px] text-white/40">JWT · Behavior-Only Privacy</span>
      </SpotlightCard>
    </div>
  );
}

/* ------------------------------------------------------------------ HF-08 */
export function GuardHomeContent({ onDuty = true, onToggleDuty, alerts, onOpenAlert, statuses = {}, interactive = false }: {
  onDuty?: boolean;
  onToggleDuty?: () => void;
  alerts?: Incident[];
  onOpenAlert?: (id: string) => void;
  statuses?: Record<string, IncidentStatus>;
  interactive?: boolean;
}) {
  const list = alerts ?? [INCIDENTS[0]];
  return (
    <div className="relative flex h-full w-full flex-col gap-5 overflow-hidden bg-[#050505] px-6 pb-28 pt-14">
      <MorphingGlows />
      <div className="relative z-[2] flex flex-col gap-2">
        <span className="cs-meta text-[9px] text-white/40">Thu · 27 Dec · PKT</span>
        <h2 className="cs-display text-[40px] leading-[1] text-[#EBEBEB]">
          Evening shift, <span className="cs-italic-accent">Bilal</span>
        </h2>
      </div>
      <SpotlightCard static className="relative z-[2] flex flex-col gap-4 p-6">
        <div className="flex items-center justify-between">
          <span className="cs-meta text-[9px] text-white/40">Duty status</span>
          <span className="cs-meta text-[9px] text-white/40">Lahore Mart · RG-01</span>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={onDuty}
          aria-label="Toggle on duty"
          disabled={!interactive}
          onClick={onToggleDuty}
          className="relative flex h-24 w-full items-center justify-between rounded-3xl border border-white/10 bg-white/[0.02] px-6 text-left"
        >
          {onDuty ? <span aria-hidden="true" className="dot-ping absolute left-5 top-1/2 h-10 w-10 -translate-y-1/2 rounded-full border border-[#10B981]/40" /> : null}
          <div className="relative flex flex-col gap-1 pl-12">
            <span className="cs-display text-3xl text-[#EBEBEB]">{onDuty ? 'ON DUTY' : 'OFF DUTY'}</span>
            <span className="cs-meta text-[8px] text-white/40">{onDuty ? 'Silent haptic active' : 'Excluded from live alerts'}</span>
          </div>
          <span className={`relative flex h-9 w-16 items-center rounded-full border p-1 ${onDuty ? 'border-[#10B981]/50' : 'border-white/15'}`}>
            <span className={`block h-6 w-6 rounded-full transition-transform duration-500 ${onDuty ? 'translate-x-7 bg-[#10B981]' : 'bg-white/40'}`} style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }} />
          </span>
        </button>
      </SpotlightCard>
      <div className="relative z-[2] flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="cs-meta text-[9px] text-white/50">Active alerts</span>
          <span className="cs-meta cs-num text-[9px] text-white/40">{list.length} open</span>
        </div>
        {list.map((inc) => (
          <button key={inc.id} type="button" onClick={() => onOpenAlert?.(inc.id)} disabled={!interactive} className="glass-inner flex items-center gap-4 p-4 text-left">
            <div className="h-16 w-14 shrink-0 overflow-hidden rounded-2xl border border-white/10">
              <svg viewBox="0 0 60 70" className="block h-full w-full" aria-hidden="true">
                <rect width="60" height="70" fill="#0b0b0b" />
                <circle cx="30" cy="28" r="12" fill="#1f1f1f" stroke="rgba(255,255,255,0.15)" />
                <path d="M8 70 Q 30 44 52 70 Z" fill="#171717" />
              </svg>
            </div>
            <div className="flex flex-1 flex-col gap-1">
              <div className="flex items-center justify-between">
                <span className="cs-display cs-num text-2xl text-[#EBEBEB]">{inc.score}%</span>
                <StatusChip status={statuses[inc.id] ?? inc.status} />
              </div>
              <span className="text-sm text-[#EBEBEB]">{inc.zone}</span>
              <span className="cs-meta cs-num text-[8px] text-white/40">{inc.time} PKT · {inc.id}</span>
            </div>
          </button>
        ))}
      </div>
      <GuardBottomNav active="home" />
    </div>
  );
}

export function HFGuardHomeScreen() {
  return <GuardHomeContent />;
}

/* ------------------------------------------------------------------ HF-09 */
export function SilentAlertContent({ status = 'Pending Review', playing = false, seconds = 4, onTogglePlay, onAcknowledge, onDismiss, interactive = false }: {
  status?: IncidentStatus;
  playing?: boolean;
  seconds?: number;
  onTogglePlay?: () => void;
  onAcknowledge?: () => void;
  onDismiss?: () => void;
  interactive?: boolean;
}) {
  const inc = INCIDENTS[0];
  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden bg-[#050505]">
      <MorphingGlows />
      <div className="relative z-[2] flex flex-1 flex-col gap-5 overflow-hidden px-6 pb-32 pt-12">
        <div className="flex items-center justify-between">
          <span className="cs-meta inline-flex items-center gap-2 rounded-full border border-[#F59E0B]/40 px-3 py-1.5 text-[8px] text-[#F59E0B]">
            <Vibrate size={12} aria-hidden="true" /> SILENT VIBRATION ONLY · SOUND OFF
          </span>
          <button type="button" aria-label="Close" className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-white/50">
            <X size={14} aria-hidden="true" />
          </button>
        </div>
        <div className="flex flex-col gap-2">
          <span className="cs-meta text-[9px] text-white/40">{inc.id} · {inc.time} PKT</span>
          <h2 className="cs-display text-[34px] leading-[1] text-[#EBEBEB]">Aisle 2 — <span className="cs-italic-accent">Cosmetics</span></h2>
        </div>
        <div className="glass-inner flex items-center justify-between px-5 py-4">
          <div className="flex flex-col">
            <span className="cs-display cs-num text-4xl text-[#EBEBEB]">{inc.score}%</span>
            <span className="cs-meta text-[8px] text-white/40">Suspicion score</span>
          </div>
          <div className="flex flex-col items-end">
            <span className="cs-num text-sm text-white/80">1,380 ms</span>
            <span className="cs-meta text-[8px] text-white/40">Delivery · target &lt;2,000 ms</span>
          </div>
        </div>
        <FaceSnapshotFrame width="100%" height={190} showFallback />
        <span className="cs-meta text-[8px] text-white/40">Human Review Only — No Identity Matching</span>
        <div className="flex flex-col gap-2">
          <ClipPlayer playing={playing} seconds={seconds} onToggle={onTogglePlay} expiresIn={LINK_REMAINING_SECONDS} />
          <span className="cs-meta text-[8px] text-white/40">Expires in {formatMMSS(LINK_REMAINING_SECONDS)}</span>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 z-[5] flex gap-3 border-t border-white/5 bg-[#050505]/80 px-6 pb-8 pt-5 backdrop-blur-md">
        <button type="button" onClick={onDismiss} disabled={!interactive} className="btn-ghost flex h-14 flex-1 items-center justify-center gap-2 rounded-full text-sm text-[#F43F5E]" style={{ borderColor: 'rgba(244,63,94,0.4)' }}>
          <X size={16} aria-hidden="true" /> DISMISS
        </button>
        <button type="button" onClick={onAcknowledge} disabled={!interactive} className={`flex h-14 flex-1 items-center justify-center gap-2 rounded-full text-sm ${status === 'Acknowledged' ? 'bg-[#10B981] text-[#050505]' : 'border border-[#10B981]/60 text-[#10B981]'}`}>
          <CircleCheck size={16} aria-hidden="true" /> {status === 'Acknowledged' ? 'ACKNOWLEDGED' : 'ACKNOWLEDGE'}
        </button>
      </div>
    </div>
  );
}

export function HFSilentAlertScreen() {
  return <SilentAlertContent />;
}

/* ------------------------------------------------------------------ HF-10 */
export function GuardHistoryContent({ filter = 'All', onFilter, statuses = {}, interactive = false }: { filter?: string; onFilter?: (f: string) => void; statuses?: Record<string, IncidentStatus>; interactive?: boolean }) {
  const records = INCIDENTS.slice(1, 6);
  const filters = ['All', 'Acknowledged', 'Dismissed'];
  const visible = records.filter((r) => filter === 'All' || (statuses[r.id] ?? r.status) === filter);
  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden bg-[#050505]">
      <MorphingGlows />
      <div className="relative z-[2] flex flex-1 flex-col gap-5 px-6 pb-28 pt-14">
        <span className="cs-display text-[34px] leading-none text-[#EBEBEB]">Shift <span className="cs-italic-accent">history</span></span>
        <div className="flex gap-2">
          {filters.map((f) => (
            <button key={f} type="button" disabled={!interactive} onClick={() => onFilter?.(f)} className={`cs-meta rounded-full border px-4 py-2 text-[8px] ${filter === f ? 'border-[#10B981]/60 text-white' : 'border-white/10 text-white/50'}`}>
              {f}
            </button>
          ))}
        </div>
        <div className="flex flex-col gap-2">
          {visible.map((r) => (
            <div key={r.id} className="glass-inner flex items-center justify-between px-4 py-3">
              <div className="flex flex-col gap-1">
                <span className="text-sm text-[#EBEBEB]">{r.zone}</span>
                <span className="cs-meta cs-num text-[8px] text-white/40">{r.time} PKT · {r.id}</span>
              </div>
              <div className="flex flex-col items-end gap-1">
                <span className="cs-num text-sm text-white/80">{r.score}%</span>
                <StatusChip status={statuses[r.id] ?? r.status} />
              </div>
            </div>
          ))}
          {visible.length === 0 ? <span className="text-sm text-white/40">No records for this filter.</span> : null}
        </div>
      </div>
      <GuardBottomNav active="history" />
    </div>
  );
}

export function HFGuardHistoryScreen() {
  return <GuardHistoryContent />;
}
