import { CircleCheck, Pencil, Play, Plus, Pause, ShieldCheck, X, Mail, KeyRound } from 'lucide-react';
import SimulatedCCTVFrame, { type SceneVariant } from '../components/cyber/SimulatedCCTVFrame';
import FaceSnapshotFrame from '../components/cyber/FaceSnapshotFrame';
import MorphingGlows from '../components/cyber/MorphingGlows';
import SpotlightCard from '../components/cyber/SpotlightCard';
import CountUp from '../components/cyber/CountUp';
import StatusPill from '../components/cyber/StatusPill';
import { CAMERAS, GUARDS, HEATMAP_ZONES, INCIDENTS, KPI, formatMMSS, LINK_REMAINING_SECONDS, type CameraZone, type Incident, type IncidentStatus, type Guard } from '../data/mockData';
import { DashboardSidebar, DashboardTopStrip, Panel, ScoreGauge, StatusChip, HeadCell, type DashTab } from './shared';

const SCENE_FOR_CAM: Record<CameraZone['id'], SceneVariant> = {
  'CAM-01': 'aisle',
  'CAM-02': 'electronics',
  'CAM-03': 'pharmacy',
  'CAM-04': 'checkout',
};

/* ------------------------------------------------------------------ HF-01 */
export function HFLoginScreen() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#050505]">
      <MorphingGlows />
      <SpotlightCard static className="relative z-[2] w-[460px] p-12">
        <div className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-[#050505]">
              <ShieldCheck size={20} aria-hidden="true" />
            </div>
            <span className="cs-meta text-[10px] text-white/50">RetailGuard · Web Console</span>
          </div>
          <div className="flex flex-col gap-3">
            <h2 className="cs-display text-6xl leading-[0.95] text-[#EBEBEB]">
              Welcome <span className="cs-italic-accent">back.</span>
            </h2>
            <p className="text-sm font-light text-white/50">Sign in to monitor Store #RG-01 with behaviour-only alerts.</p>
          </div>
          <div className="flex flex-col gap-4">
            <label className="flex h-12 items-center gap-3 rounded-full border border-white/10 bg-white/[0.02] px-5 text-sm text-white/60">
              <Mail size={16} aria-hidden="true" />
              <span>tariq.mahmood@lahoremart.pk</span>
            </label>
            <label className="flex h-12 items-center gap-3 rounded-full border border-white/10 bg-white/[0.02] px-5 text-sm text-white/40">
              <KeyRound size={16} aria-hidden="true" />
              <span>••••••••••••</span>
            </label>
          </div>
          <div className="flex items-center justify-between">
            <span className="cs-meta text-[9px] text-white/40">Role tag</span>
            <div className="flex gap-2">
              <StatusPill tone="accent">Admin</StatusPill>
              <StatusPill tone="neutral">Manager</StatusPill>
            </div>
          </div>
          <button type="button" className="btn-solid pulse-glow flex h-12 w-full items-center justify-center rounded-full text-sm font-medium">
            Sign In
          </button>
        </div>
      </SpotlightCard>
    </div>
  );
}

/* ------------------------------------------------------------------ HF-02 */
interface LiveGridProps {
  statuses?: Record<string, IncidentStatus>;
  onOpenAlert?: (id: string) => void;
  interactive?: boolean;
  tab?: DashTab;
  onNavigate?: (tab: DashTab) => void;
}

export function LiveAlertCard({ incident, status, onOpen, interactive }: { incident: Incident; status: IncidentStatus; onOpen?: () => void; interactive?: boolean }) {
  const body = (
    <div className="glass-inner flex gap-4 p-4 text-left">
      <FaceSnapshotFrame width={92} height={104} showFallback={false} caption="HUMAN REVIEW ONLY" className="shrink-0" />
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex items-start justify-between gap-2">
          <span className="cs-num cs-display text-3xl text-[#EBEBEB]">{incident.score}%</span>
          <StatusChip status={status} />
        </div>
        <span className="text-sm text-[#EBEBEB]">{incident.zone}</span>
        <span className="cs-meta cs-num text-[9px] text-white/40">
          {incident.time} PKT · {incident.id} · {incident.track}
        </span>
        <span className="cs-meta text-[9px] text-white/40">Score ≥85% · Urgent</span>
      </div>
    </div>
  );
  if (interactive && onOpen) {
    return (
      <button type="button" onClick={onOpen} className="hover-lift w-full rounded-2xl text-left">
        {body}
      </button>
    );
  }
  return body;
}

export function LiveAlertDrawer({ statuses = {}, onOpenAlert, interactive = false }: { statuses?: Record<string, IncidentStatus>; onOpenAlert?: (id: string) => void; interactive?: boolean }) {
  const list = INCIDENTS.slice(0, 3);
  return (
    <Panel className="flex h-full w-[340px] shrink-0 flex-col gap-4 p-6">
      <div className="flex items-center justify-between">
        <span className="cs-display text-2xl text-[#EBEBEB]">Live Alert Drawer</span>
        <span className="cs-meta cs-num text-[9px] text-white/40">{list.length} recent</span>
      </div>
      <div className="flex flex-col gap-3">
        {list.map((inc) => (
          <LiveAlertCard
            key={inc.id}
            incident={inc}
            status={statuses[inc.id] ?? inc.status}
            interactive={interactive}
            onOpen={() => onOpenAlert?.(inc.id)}
          />
        ))}
      </div>
      <div className="mt-auto cs-meta text-[9px] text-white/40">Face snapshots are event-triggered · human review only</div>
    </Panel>
  );
}

export function LiveCameraGrid() {
  const scores: Record<CameraZone['id'], number> = { 'CAM-01': 91, 'CAM-02': 87, 'CAM-03': 0, 'CAM-04': 89 };
  return (
    <div className="grid grid-cols-2 gap-5">
      {CAMERAS.map((cam) => {
        const online = cam.status === 'Online';
        return (
          <SimulatedCCTVFrame
            key={cam.id}
            camId={cam.id}
            zone={cam.zone}
            fps={cam.fps}
            online={online}
            variant={SCENE_FOR_CAM[cam.id]}
            score={scores[cam.id] || 0}
            overlays={online}
            aspect="16 / 10"
            className="w-full"
          />
        );
      })}
    </div>
  );
}

export function HFLiveGridScreen({ statuses, onOpenAlert, interactive = false, tab = 'live', onNavigate }: LiveGridProps) {
  return (
    <div className="relative flex h-full w-full gap-6 bg-[#050505] p-6">
      <MorphingGlows />
      <div className="relative z-[2] flex h-full gap-6">
        <DashboardSidebar active={tab} onSelect={onNavigate} interactive={interactive} />
      </div>
      <div className="relative z-[2] flex min-w-0 flex-1 flex-col gap-6">
        <DashboardTopStrip online={KPI.onlineCameras} total={KPI.totalCameras} reconnecting={KPI.reconnecting} />
        <div className="flex min-h-0 flex-1 gap-6">
          <div className="flex min-w-0 flex-1 flex-col gap-4">
            <div className="flex items-center justify-between">
              <span className="cs-display text-3xl text-[#EBEBEB]">
                Live <span className="cs-italic-accent">cameras</span>
              </span>
              <span className="cs-meta text-[9px] text-white/40">YOLOv8 · ByteTrack · MediaPipe Pose</span>
            </div>
            <LiveCameraGrid />
          </div>
          <LiveAlertDrawer statuses={statuses} onOpenAlert={onOpenAlert} interactive={interactive} />
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ HF-03 */
export function ClipPlayer({ playing = false, seconds = 4, onToggle, expiresIn = LINK_REMAINING_SECONDS }: { playing?: boolean; seconds?: number; onToggle?: () => void; expiresIn?: number }) {
  const pct = Math.min(100, (seconds / 10) * 100);
  return (
    <div className="flex flex-col gap-4">
      <SimulatedCCTVFrame camId="CAM-01" zone="10 s evidence clip" fps={18} online variant="aisle" score={91} aspect="16 / 9" />
      <div className="flex items-center gap-4">
        <button type="button" onClick={onToggle} aria-label={playing ? 'Pause clip' : 'Play clip'} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 text-[#EBEBEB] transition-colors duration-300 hover:border-[#10B981]/60">
          {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
        </button>
        <div className="relative h-1 flex-1 rounded-full bg-white/10">
          <div className="absolute left-0 top-0 h-1 rounded-full bg-[#10B981]" style={{ width: `${pct}%` }} />
          <div className="absolute top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-[#EBEBEB]" style={{ left: `calc(${pct}% - 6px)` }} />
        </div>
        <span className="cs-meta cs-num text-[10px] text-white/60">00:{seconds.toString().padStart(2, '0')} / 00:10</span>
      </div>
      <StatusPill tone="accent" dot={false} className="self-start">
        Signed URL expires in {formatMMSS(expiresIn)}
      </StatusPill>
    </div>
  );
}

export function AlertModalCard({ incident, status, playing, seconds, onTogglePlay, onAcknowledge, onDismiss, onClose, interactive = false }: {
  incident: Incident;
  status: IncidentStatus;
  playing?: boolean;
  seconds?: number;
  onTogglePlay?: () => void;
  onAcknowledge?: () => void;
  onDismiss?: () => void;
  onClose?: () => void;
  interactive?: boolean;
}) {
  return (
    <SpotlightCard static className="relative z-[2] w-[1040px] p-10">
      <div className="flex items-start justify-between gap-6">
        <div className="flex flex-col gap-3">
          <span className="cs-meta text-[10px] text-white/40">Alert detail · {incident.id} · {incident.time} PKT</span>
          <h3 className="cs-display text-5xl leading-none text-[#EBEBEB]">{incident.zone}</h3>
        </div>
        <div className="flex items-center gap-3">
          <StatusChip status={status} />
          {interactive && onClose ? (
            <button type="button" aria-label="Close alert" onClick={onClose} className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/60 transition-colors duration-300 hover:text-white">
              <X size={16} aria-hidden="true" />
            </button>
          ) : null}
        </div>
      </div>
      <div className="mt-8 grid grid-cols-[300px_1fr] gap-10">
        <div className="flex flex-col gap-6">
          <FaceSnapshotFrame width={300} height={300} showFallback />
          <div className="flex items-center gap-6">
            <ScoreGauge value={incident.score} size={150} />
            <div className="flex flex-col gap-2">
              <span className="cs-meta text-[9px] text-white/40">Suspicion score</span>
              <StatusPill tone="urgent">Urgent · ≥85%</StatusPill>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-5">
          <span className="cs-meta text-[9px] text-white/40">10 s evidence clip · pre/post buffer</span>
          <ClipPlayer playing={playing} seconds={seconds} onToggle={onTogglePlay} />
          <div className="glass-inner grid grid-cols-3 gap-4 p-5">
            <MetaCell label="Track" value={incident.track} />
            <MetaCell label="Trigger" value={incident.trigger} />
            <MetaCell label="Delivery" value="1,380 ms" />
          </div>
        </div>
      </div>
      <div className="mt-10 flex items-center justify-between border-t border-white/5 pt-8">
        <span className="cs-meta text-[9px] text-white/40">Behaviour-only · no identity matching</span>
        <div className="flex items-center gap-3">
          <button type="button" onClick={onDismiss} className="btn-ghost flex h-12 items-center gap-2 rounded-full px-7 text-sm text-[#F43F5E]" style={{ borderColor: 'rgba(244,63,94,0.4)' }}>
            <X size={16} aria-hidden="true" /> Dismiss
          </button>
          <button type="button" onClick={onAcknowledge} className="flex h-12 items-center gap-2 rounded-full border border-[#10B981]/60 px-7 text-sm text-[#10B981] transition-colors duration-300 hover:bg-[#10B981]/5">
            <CircleCheck size={16} aria-hidden="true" /> Acknowledge
          </button>
        </div>
      </div>
    </SpotlightCard>
  );
}

function MetaCell({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="cs-meta text-[9px] text-white/40">{label}</span>
      <span className="cs-num text-sm text-[#EBEBEB]">{value}</span>
    </div>
  );
}

export function HFAlertModalScreen() {
  const inc = INCIDENTS[0];
  return (
    <div className="relative h-full w-full bg-[#050505]">
      <div className="pointer-events-none absolute inset-0 opacity-60">
        <HFLiveGridScreen statuses={{}} />
      </div>
      <div className="absolute inset-0 z-[10] flex items-center justify-center bg-[#050505]/80">
        <AlertModalCard incident={inc} status={inc.status} />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ HF-04 */
export function HFHistoryScreen({ statuses = {}, interactive = false, onOpenAlert, filter = 'All', onFilter, onNavigate }: { statuses?: Record<string, IncidentStatus>; interactive?: boolean; onOpenAlert?: (id: string) => void; filter?: string; onFilter?: (f: string) => void; onNavigate?: (tab: DashTab) => void }) {
  const filters = ['All', 'Pending Review', 'Acknowledged', 'Dismissed', 'Historical Sync'];
  const rows = INCIDENTS.filter((i) => filter === 'All' || (statuses[i.id] ?? i.status) === filter);
  const cols = '96px 1.6fr 1fr 1fr 1fr 1.2fr 110px';
  return (
    <div className="relative flex h-full w-full gap-6 bg-[#050505] p-6">
      <MorphingGlows />
      <div className="relative z-[2] flex h-full gap-6">
        <DashboardSidebar active="history" interactive={interactive} onSelect={onNavigate} />
      </div>
      <div className="relative z-[2] flex min-w-0 flex-1 flex-col gap-6">
        <DashboardTopStrip online={3} total={4} reconnecting={1} title="Incident History" />
        <div className="glass flex items-center gap-3 p-4">
          <div className="flex h-10 flex-1 items-center rounded-full border border-white/10 px-5 text-sm text-white/40">Search incident, zone or track…</div>
          {['Date · Last 7 days', 'Zone · All', 'Status'].map((f) => (
            <span key={f} className="cs-meta rounded-full border border-white/10 px-4 py-2.5 text-[9px] text-white/60">{f}</span>
          ))}
        </div>
        <Panel className="flex min-h-0 flex-1 flex-col overflow-hidden">
          <div className="grid items-center border-b border-white/5" style={{ gridTemplateColumns: cols }}>
            <HeadCell>Snapshot</HeadCell>
            <HeadCell>Zone</HeadCell>
            <HeadCell>Score</HeadCell>
            <HeadCell>Trigger</HeadCell>
            <HeadCell>Time PKT</HeadCell>
            <HeadCell>Status</HeadCell>
            <HeadCell>Action</HeadCell>
          </div>
          {rows.map((inc) => {
            const status = statuses[inc.id] ?? inc.status;
            return (
              <div key={inc.id} className="hairline-row grid items-center" style={{ gridTemplateColumns: cols }}>
                <div className="px-4 py-3">
                  <div className="h-10 w-12 overflow-hidden rounded-2xl border border-white/10 bg-[#0a0a0a]">
                    <svg viewBox="0 0 60 40" className="block h-full w-full" aria-hidden="true">
                      <rect width="60" height="40" fill="#0b0b0b" />
                      <circle cx="30" cy="18" r="7" fill="#1f1f1f" stroke="rgba(255,255,255,0.15)" />
                      <path d="M12 40 Q 30 26 48 40 Z" fill="#171717" />
                    </svg>
                  </div>
                </div>
                <div className="px-4 py-3 text-sm text-[#EBEBEB]">
                  {inc.zone}
                  <span className="cs-meta block text-[9px] text-white/40">{inc.id} · {inc.track}</span>
                </div>
                <div className="cs-num px-4 py-3 text-sm text-[#EBEBEB]">
                  <span>{inc.score}%</span>
                  <div className="mt-2 h-[3px] w-16 rounded-full bg-white/10">
                    <div className="h-[3px] rounded-full bg-[#10B981]" style={{ width: `${inc.score}%` }} />
                  </div>
                </div>
                <div className="cs-meta px-4 py-3 text-[9px] text-white/50">{inc.trigger}</div>
                <div className="cs-num px-4 py-3 text-sm text-white/60">{inc.time}</div>
                <div className="px-4 py-3">
                  <StatusChip status={status} />
                  {inc.status === 'Historical Sync' ? (
                    <span className="cs-meta mt-2 block text-[8px] text-white/40">No vibration spam</span>
                  ) : null}
                </div>
                <div className="px-4 py-3">
                  {interactive ? (
                    <button type="button" onClick={() => onOpenAlert?.(inc.id)} className="cs-meta rounded-full border border-white/15 px-4 py-2 text-[9px] text-white/80 transition-colors duration-300 hover:border-[#10B981]/60">
                      Inspect
                    </button>
                  ) : (
                    <span className="cs-meta inline-block rounded-full border border-white/15 px-4 py-2 text-[9px] text-white/80">Inspect</span>
                  )}
                </div>
              </div>
            );
          })}
        </Panel>
        {interactive ? (
          <div className="flex gap-2">
            {filters.map((f) => (
              <button key={f} type="button" onClick={() => onFilter?.(f)} className={`cs-meta rounded-full border px-4 py-2 text-[9px] transition-colors duration-300 ${filter === f ? 'border-[#10B981]/60 text-white' : 'border-white/10 text-white/50'}`}>
                {f}
              </button>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ HF-05 */
const HEAT_FILL: Record<'High' | 'Medium' | 'Low', string> = {
  High: 'rgba(244,63,94,0.22)',
  Medium: 'rgba(245,158,11,0.16)',
  Low: 'rgba(16,185,129,0.10)',
};

export function HeatmapSvg() {
  const cells = [
    { x: 60, y: 60, w: 150, h: 170, zone: HEATMAP_ZONES[4] },
    { x: 230, y: 60, w: 150, h: 170, zone: HEATMAP_ZONES[0] },
    { x: 400, y: 60, w: 150, h: 170, zone: HEATMAP_ZONES[1] },
    { x: 570, y: 60, w: 150, h: 170, zone: HEATMAP_ZONES[5] },
    { x: 60, y: 270, w: 150, h: 170, zone: HEATMAP_ZONES[2] },
    { x: 230, y: 270, w: 320, h: 170, zone: HEATMAP_ZONES[3] },
    { x: 570, y: 270, w: 150, h: 170, zone: HEATMAP_ZONES[5] },
  ];
  return (
    <svg viewBox="0 0 800 520" className="block h-full w-full" role="img" aria-label="Supermarket floorplan heatmap">
      <rect x="20" y="20" width="760" height="480" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
      {cells.map((c) => (
        <g key={`${c.x}-${c.y}`}>
          <rect x={c.x} y={c.y} width={c.w} height={c.h} fill={HEAT_FILL[c.zone.level]} stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
          <text x={c.x + 12} y={c.y + 24} fontSize="11" fill="rgba(235,235,235,0.6)" fontFamily="Space Grotesk, sans-serif" letterSpacing="2">
            {c.zone.zone.toUpperCase()}
          </text>
          <text x={c.x + 12} y={c.y + c.h - 16} fontSize="30" fill="#EBEBEB" fontFamily="Newsreader, serif">
            {c.zone.count}
          </text>
        </g>
      ))}
      {[
        { x: 300, y: 150, id: 'CAM-01' },
        { x: 470, y: 150, id: 'CAM-02' },
        { x: 300, y: 360, id: 'CAM-03' },
        { x: 480, y: 420, id: 'CAM-04' },
      ].map((cam) => (
        <g key={cam.id}>
          <circle cx={cam.x} cy={cam.y} r="6" fill="#050505" stroke="#10B981" strokeWidth="1.5" />
          <text x={cam.x + 12} y={cam.y + 4} fontSize="10" fill="rgba(235,235,235,0.7)" fontFamily="Space Grotesk, sans-serif">{cam.id}</text>
        </g>
      ))}
      <rect x="650" y="450" width="120" height="30" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
      <text x="660" y="470" fontSize="10" fill="rgba(235,235,235,0.5)" fontFamily="Space Grotesk, sans-serif">MAIN EXIT</text>
    </svg>
  );
}

export function HFHeatmapScreen({ interactive = false, onNavigate }: { interactive?: boolean; onNavigate?: (tab: DashTab) => void } = {}) {
  return (
    <div className="relative flex h-full w-full gap-6 bg-[#050505] p-6">
      <MorphingGlows />
      <div className="relative z-[2] flex h-full gap-6">
        <DashboardSidebar active="heatmap" interactive={interactive} onSelect={onNavigate} />
      </div>
      <div className="relative z-[2] flex min-w-0 flex-1 flex-col gap-6">
        <DashboardTopStrip online={3} total={4} reconnecting={1} title="Risk Heatmap" />
        <div className="flex min-h-0 flex-1 gap-6">
          <Panel className="flex min-w-0 flex-1 flex-col gap-4 p-8">
            <div className="flex items-center justify-between">
              <span className="cs-display text-3xl text-[#EBEBEB]">Floorplan <span className="cs-italic-accent">heat</span></span>
              <span className="cs-meta text-[9px] text-white/40">Sample · last 7 days</span>
            </div>
            <div className="glass-inner flex-1 p-6">
              <HeatmapSvg />
            </div>
          </Panel>
          <div className="flex w-[300px] shrink-0 flex-col gap-4">
            {[
              { v: 14, l: 'Alerts', s: 'Sample total · 7 days' },
              { v: 'Aisle 2', l: 'Top zone', s: 'Cosmetics · 5 events' },
              { v: '11%', l: 'Sample false alarm', s: 'Illustrative, not a test result' },
              { v: '38s', l: 'Sample response', s: 'Illustrative, not a test result' },
            ].map((k) => (
              <SpotlightCard static key={k.l} className="p-6">
                <span className="cs-meta text-[9px] text-white/40">{k.l}</span>
                <div className="cs-display mt-2 text-4xl text-[#EBEBEB]">{typeof k.v === 'number' ? <CountUp to={k.v} /> : k.v}</div>
                <span className="mt-2 block text-xs text-white/40">{k.s}</span>
              </SpotlightCard>
            ))}
            <div className="glass-inner mt-auto flex flex-col gap-2 p-5">
              <span className="cs-meta text-[9px] text-white/40">Legend</span>
              <div className="flex flex-wrap gap-2">
                <StatusPill tone="urgent">High</StatusPill>
                <StatusPill tone="warning">Medium</StatusPill>
                <StatusPill tone="online">Low</StatusPill>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ HF-06 */
export function CameraTable({ reconnect, names, onToggleReconnect, onRename, renaming, renameValue, onRenameChange, onSaveRename }: {
  reconnect?: Record<string, boolean>;
  names?: Record<string, string>;
  onToggleReconnect?: (id: string) => void;
  onRename?: (id: string) => void;
  renaming?: string | null;
  renameValue?: string;
  onRenameChange?: (v: string) => void;
  onSaveRename?: () => void;
}) {
  const cols = '110px 1.4fr 1.6fr 150px 150px 60px';
  return (
    <Panel className="flex flex-col overflow-hidden">
      <div className="grid items-center border-b border-white/5" style={{ gridTemplateColumns: cols }}>
        <HeadCell>Camera</HeadCell>
        <HeadCell>Zone</HeadCell>
        <HeadCell>RTSP (masked)</HeadCell>
        <HeadCell>Health</HeadCell>
        <HeadCell>Auto-reconnect</HeadCell>
        <HeadCell>Edit</HeadCell>
      </div>
      {CAMERAS.map((cam) => {
        const on = reconnect ? reconnect[cam.id] ?? cam.autoReconnect : cam.autoReconnect;
        return (
          <div key={cam.id} className="hairline-row grid items-center" style={{ gridTemplateColumns: cols }}>
            <div className="cs-meta px-4 py-4 text-[10px] text-white/80">{cam.id}</div>
            <div className="px-4 py-4 text-sm text-[#EBEBEB]">
              {renaming === cam.id ? (
                <input
                  aria-label="Rename camera zone"
                  value={renameValue ?? names?.[cam.id] ?? cam.zone}
                  onChange={(e) => onRenameChange?.(e.target.value)}
                  onBlur={() => onSaveRename?.()}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') onSaveRename?.();
                  }}
                  className="h-9 w-full rounded-full border border-[#10B981]/50 bg-transparent px-4 text-sm text-[#EBEBEB] outline-none"
                />
              ) : (
                names?.[cam.id] ?? cam.zone
              )}
            </div>
            <div className="cs-num px-4 py-4 text-xs text-white/50">{cam.rtspMasked}</div>
            <div className="px-4 py-4">
              <StatusPill tone={cam.status === 'Online' ? 'online' : 'warning'}>
                {cam.status === 'Online' ? `Online · ${cam.fps} FPS` : `Reconnecting · ${cam.attempt ?? ''}`}
              </StatusPill>
            </div>
            <div className="px-4 py-4">
              <button
                type="button"
                aria-pressed={on}
                aria-label={`Auto-reconnect ${cam.id}`}
                onClick={() => onToggleReconnect?.(cam.id)}
                className={`flex h-7 w-14 items-center rounded-full border p-1 transition-colors duration-300 ${on ? 'border-[#10B981]/50' : 'border-white/15'}`}
              >
                <span className={`block h-4 w-4 rounded-full transition-transform duration-500 ${on ? 'translate-x-7 bg-[#10B981]' : 'translate-x-0 bg-white/40'}`} style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }} />
              </button>
            </div>
            <div className="px-4 py-4">
              <button type="button" aria-label={`Rename ${cam.id}`} onClick={() => onRename?.(cam.id)} className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/60 transition-colors duration-300 hover:text-white">
                <Pencil size={14} aria-hidden="true" />
              </button>
            </div>
          </div>
        );
      })}
    </Panel>
  );
}

export function GuardsOverview({ guards = GUARDS, onToggleDuty, interactive = false, onAdd }: { guards?: Guard[]; onToggleDuty?: (name: string) => void; interactive?: boolean; onAdd?: () => void }) {
  return (
    <Panel className="flex flex-col gap-4 p-6">
      <div className="flex items-center justify-between">
        <span className="cs-display text-2xl text-[#EBEBEB]">Guards</span>
        <button type="button" onClick={onAdd} className="cs-meta flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-[9px] text-white/80 transition-colors duration-300 hover:border-[#10B981]/50">
          <Plus size={12} aria-hidden="true" /> Add Guard
        </button>
      </div>
      {guards.map((g) => (
        <div key={g.name} className="glass-inner flex items-center justify-between gap-3 p-4">
          <div className="flex items-center gap-3">
            <div className="cs-meta flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-[10px] text-white/80">{g.initials}</div>
            <div className="flex flex-col">
              <span className="text-sm text-[#EBEBEB]">{g.name}</span>
              <span className="cs-meta text-[8px] text-white/40">{g.shift}</span>
            </div>
          </div>
          {interactive && onToggleDuty ? (
            <button type="button" onClick={() => onToggleDuty(g.name)} className="cs-meta flex items-center gap-2 rounded-full border border-white/10 px-3 py-1.5 text-[8px] text-white/70">
              <span className={`h-1.5 w-1.5 rounded-full ${g.onDuty ? 'bg-[#10B981]' : 'bg-white/30'}`} aria-hidden="true" />
              {g.onDuty ? 'On Duty' : 'Off Duty'}
            </button>
          ) : (
            <StatusPill tone={g.onDuty ? 'online' : 'neutral'}>{g.onDuty ? 'On Duty' : 'Off Duty'}</StatusPill>
          )}
        </div>
      ))}
    </Panel>
  );
}

export function HFCamerasScreen({ tab = 'cameras', onTab, reconnect, onToggleReconnect, renaming, renameValue, onRename, onRenameChange, onSaveRename, guards, onToggleDuty, names, onNavigate, interactive = false }: {
  names?: Record<string, string>;
  onNavigate?: (tab: DashTab) => void;
  tab?: 'cameras' | 'guards';
  onTab?: (t: 'cameras' | 'guards') => void;
  reconnect?: Record<string, boolean>;
  onToggleReconnect?: (id: string) => void;
  renaming?: string | null;
  renameValue?: string;
  onRename?: (id: string) => void;
  onRenameChange?: (v: string) => void;
  onSaveRename?: () => void;
  guards?: Guard[];
  onToggleDuty?: (name: string) => void;
  interactive?: boolean;
}) {
  return (
    <div className="relative flex h-full w-full gap-6 bg-[#050505] p-6">
      <MorphingGlows />
      <div className="relative z-[2] flex h-full gap-6">
        <DashboardSidebar active={tab} interactive={interactive} onSelect={onNavigate} />
      </div>
      <div className="relative z-[2] flex min-w-0 flex-1 flex-col gap-6">
        <DashboardTopStrip online={3} total={4} reconnecting={1} title="Camera & Guard Management" />
        <div className="flex items-center justify-between">
          <div className="glass flex gap-1 rounded-full p-1">
            {(['cameras', 'guards'] as const).map((t) => (
              <button
                key={t}
                type="button"
                disabled={!interactive}
                onClick={() => onTab?.(t)}
                className={`cs-meta rounded-full px-6 py-2.5 text-[10px] transition-colors duration-300 ${tab === t ? 'bg-white text-[#050505]' : 'text-white/50'}`}
              >
                {t === 'cameras' ? 'Cameras' : 'Guards'}
              </button>
            ))}
          </div>
          <span className="cs-meta text-[9px] text-white/40">Changes sync to Local Store PC · RG-01-JOHAR</span>
        </div>
        <div className="flex min-h-0 flex-1 gap-6">
          <div className="flex min-w-0 flex-1 flex-col gap-4">
            {tab === 'cameras' ? (
              <CameraTable reconnect={reconnect} names={names} onToggleReconnect={onToggleReconnect} onRename={onRename} renaming={renaming} renameValue={renameValue} onRenameChange={onRenameChange} onSaveRename={onSaveRename} />
            ) : (
              <Panel className="flex flex-col gap-3 p-6">
                <span className="cs-display text-3xl text-[#EBEBEB]">Guard <span className="cs-italic-accent">accounts</span></span>
                <span className="text-sm text-white/40">Disable accounts or flip duty status. Off-duty guards are excluded from live alerts.</span>
              </Panel>
            )}
          </div>
          <div className="w-[340px] shrink-0">
            <GuardsOverview guards={guards} onToggleDuty={onToggleDuty} interactive={interactive} />
          </div>
        </div>
      </div>
    </div>
  );
}
