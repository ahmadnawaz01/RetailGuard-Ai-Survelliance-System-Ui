import type { ReactNode } from 'react';
import { Cpu, HardDrive, Cloud, Camera, Link, KeyRound, Mail, Play, Wifi, WifiOff, RefreshCw } from 'lucide-react';
import MorphingGlows from '../components/cyber/MorphingGlows';
import SpotlightCard from '../components/cyber/SpotlightCard';
import CountUp from '../components/cyber/CountUp';
import StatusPill from '../components/cyber/StatusPill';
import { CAMERAS, STORE } from '../data/mockData';

/* ------------------------------------------------------------------ HF-11 */
function FlowNode({ icon: Icon, title, sub }: { icon: typeof Camera; title: string; sub: string }) {
  return (
    <div className="glass-inner flex w-[300px] items-center gap-4 p-5">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/10 text-[#EBEBEB]">
        <Icon size={18} aria-hidden="true" />
      </div>
      <div className="flex flex-col">
        <span className="text-sm text-[#EBEBEB]">{title}</span>
        <span className="cs-meta text-[8px] text-white/40">{sub}</span>
      </div>
    </div>
  );
}

export function EdgeDiagram() {
  return (
    <div className="flex flex-col items-center gap-0">
      <FlowNode icon={Camera} title="Cameras · RTSP" sub="4 feeds · MediaMTX" />
      <svg width="2" height="48" aria-hidden="true" className="block"><line x1="1" y1="0" x2="1" y2="48" stroke="rgba(255,255,255,0.25)" strokeWidth="1" strokeDasharray="3 3" /></svg>
      <FlowNode icon={Cpu} title="Edge AI · Local Store PC" sub="YOLOv8 · ByteTrack · MediaPipe Pose · YuNet" />
      <svg width="2" height="48" aria-hidden="true" className="block"><line x1="1" y1="0" x2="1" y2="48" stroke="rgba(255,255,255,0.25)" strokeWidth="1" strokeDasharray="3 3" /></svg>
      <FlowNode icon={HardDrive} title="Local Disk · Sync Queue" sub="7-day clip retention" />
      <svg width="2" height="48" aria-hidden="true" className="block"><line x1="1" y1="0" x2="1" y2="48" stroke="rgba(255,255,255,0.25)" strokeWidth="1" strokeDasharray="3 3" /></svg>
      <FlowNode icon={Cloud} title="Cloud · Node.js + MongoDB" sub="Socket.IO · FCM HTTP v1" />
    </div>
  );
}

export function PairingForm({ interactive = false, onSubmit, submitted = false }: { interactive?: boolean; onSubmit?: () => void; submitted?: boolean }) {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <span className="cs-meta text-[9px] text-white/40">Local Store PC · localhost:8000</span>
        <h2 className="cs-display text-5xl leading-none text-[#EBEBEB]">Link your <span className="cs-italic-accent">store</span></h2>
      </div>
      <label className="flex h-12 items-center gap-3 rounded-full border border-white/10 px-5 text-sm text-white/50">
        <Mail size={15} aria-hidden="true" /> store.pc@lahoremart.pk
      </label>
      <label className="flex h-12 items-center gap-3 rounded-full border border-white/10 px-5 text-sm text-white/40">
        <KeyRound size={15} aria-hidden="true" /> ••••••••••••
      </label>
      <label className="flex h-12 items-center justify-between rounded-full border border-[#10B981]/40 px-5">
        <span className="cs-meta text-[9px] text-white/50">Pairing Key</span>
        <span className="cs-num text-sm tracking-[0.08em] text-[#EBEBEB]">{STORE.pairingKey}</span>
      </label>
      {interactive ? (
        <button type="button" onClick={onSubmit} className="btn-solid pulse-glow flex h-12 items-center justify-center gap-2 rounded-full text-sm font-medium">
          <Link size={15} aria-hidden="true" /> {submitted ? 'Engine linked · AI running' : 'Link & Start AI Engine'}
        </button>
      ) : (
        <span className="btn-solid pulse-glow flex h-12 items-center justify-center gap-2 rounded-full text-sm font-medium">
          <Link size={15} aria-hidden="true" /> Link &amp; Start AI Engine
        </span>
      )}
    </div>
  );
}

export function HFStorePcLoginScreen() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#050505]">
      <MorphingGlows />
      <div className="glass relative z-[2] grid w-[1040px] grid-cols-2 gap-12 p-14">
        <div className="flex flex-col justify-center gap-6">
          <span className="cs-meta text-[9px] text-white/40">Edge → Cloud · Architecture</span>
          <EdgeDiagram />
        </div>
        <div className="flex flex-col justify-center">
          <PairingForm />
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ HF-12 */
export function KpiCard({ label, value, sub, staticMode = false }: { label: string; value: ReactNode; sub: string; staticMode?: boolean }) {
  return (
    <SpotlightCard static={staticMode} className="flex-1 p-8">
      <span className="cs-meta text-[9px] text-white/40">{label}</span>
      <div className="cs-display mt-3 text-5xl text-[#EBEBEB]">{value}</div>
      <span className="mt-2 block text-sm font-light text-white/40">{sub}</span>
    </SpotlightCard>
  );
}

export function OfflineSyncCards() {
  return (
    <div className="grid grid-cols-2 gap-6">
      <SpotlightCard static className="flex flex-col gap-5 p-8">
        <div className="flex items-center justify-between">
          <span className="cs-display text-3xl text-[#EBEBEB]">Online <span className="cs-italic-accent">— Synced</span></span>
          <StatusPill tone="online">Synced</StatusPill>
        </div>
        <div className="flex items-center gap-3 text-white/60">
          <Wifi size={16} aria-hidden="true" />
          <span className="text-sm">Cloud link healthy · Socket.IO connected</span>
        </div>
        <div className="glass-inner flex items-center justify-between p-5">
          <span className="cs-meta text-[9px] text-white/40">Pending</span>
          <span className="cs-display cs-num text-5xl text-[#EBEBEB]"><CountUp to={0} /></span>
        </div>
        <span className="cs-meta text-[8px] text-white/40">Last sync · 18:42:21 PKT · batch limit 25 events</span>
      </SpotlightCard>
      <SpotlightCard static className="flex flex-col gap-5 p-8">
        <div className="flex items-center justify-between">
          <span className="cs-display text-3xl text-[#EBEBEB]">Offline <span className="cs-italic-accent">Mode Preview</span></span>
          <StatusPill tone="warning">Reconnecting</StatusPill>
        </div>
        <div className="flex items-center gap-3 text-white/60">
          <WifiOff size={16} aria-hidden="true" />
          <span className="text-sm">Internet offline · events kept on local disk</span>
        </div>
        <div className="glass-inner flex items-center justify-between p-5">
          <span className="cs-meta text-[9px] text-white/40">Queued locally</span>
          <span className="cs-display cs-num text-5xl text-[#EBEBEB]"><CountUp to={3} /></span>
        </div>
        <span className="cs-meta text-[8px] text-white/40">Syncs as historical log only · no old vibration spam</span>
      </SpotlightCard>
    </div>
  );
}

export function HFStorePcCamerasScreen() {
  const cols = '120px 1.4fr 1.6fr 170px 150px';
  return (
    <div className="relative flex h-full w-full flex-col gap-6 overflow-hidden bg-[#050505] p-10">
      <MorphingGlows />
      <div className="relative z-[2] flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <span className="cs-meta text-[9px] text-white/40">Local Store PC · {STORE.code} · {STORE.pairingKey}</span>
          <span className="cs-display text-4xl text-[#EBEBEB]">Local <span className="cs-italic-accent">cameras</span> &amp; sync</span>
        </div>
        <StatusPill tone="online">AI Engine running</StatusPill>
      </div>
      <div className="relative z-[2] flex gap-6">
        <SpotlightCard static className="flex-1 p-6">
          <span className="cs-meta text-[9px] text-white/40">AI Engine</span>
          <div className="cs-display mt-2 text-4xl text-[#EBEBEB]"><CountUp to={18} /> FPS</div>
          <span className="mt-1 block text-sm text-white/40">Per-stream target · CAM-01</span>
        </SpotlightCard>
        <SpotlightCard static className="flex-1 p-6">
          <span className="cs-meta text-[9px] text-white/40">ONNX Pipeline</span>
          <div className="cs-display mt-2 text-3xl text-[#EBEBEB]">YOLOv8 + Pose + YuNet</div>
          <span className="mt-1 block text-sm text-white/40">Face crop only on event trigger</span>
        </SpotlightCard>
        <SpotlightCard static className="flex-1 p-6">
          <span className="cs-meta text-[9px] text-white/40">Retention</span>
          <div className="cs-display mt-2 text-4xl text-[#EBEBEB]"><CountUp to={7} /> Days Local</div>
          <span className="mt-1 block text-sm text-white/40">Local clips · cloud keeps metadata</span>
        </SpotlightCard>
      </div>
      <div className="glass relative z-[2] flex flex-col overflow-hidden">
        <div className="grid items-center border-b border-white/5" style={{ gridTemplateColumns: cols }}>
          {['Camera', 'Zone', 'RTSP (masked)', 'Status', 'Action'].map((h) => (
            <div key={h} className="cs-meta px-5 py-3 text-[9px] text-white/40">{h}</div>
          ))}
        </div>
        {CAMERAS.map((cam) => (
          <div key={cam.id} className="hairline-row grid items-center" style={{ gridTemplateColumns: cols }}>
            <div className="cs-meta px-5 py-4 text-[10px] text-white/80">{cam.id}</div>
            <div className="px-5 py-4">
              <span className="block h-9 w-full rounded-full border border-white/10 px-4 text-sm leading-9 text-[#EBEBEB]">{cam.zone}</span>
            </div>
            <div className="cs-num px-5 py-4 text-xs text-white/50">{cam.rtspMasked}</div>
            <div className="px-5 py-4">
              <StatusPill tone={cam.status === 'Online' ? 'online' : 'warning'}>{cam.status === 'Online' ? `Online · ${cam.fps} FPS` : 'Reconnecting · 2/5'}</StatusPill>
            </div>
            <div className="px-5 py-4">
              <span className="cs-meta inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-[9px] text-white/80">
                <Play size={10} aria-hidden="true" /> Test Stream
              </span>
            </div>
          </div>
        ))}
      </div>
      <div className="relative z-[2] flex flex-1 flex-col">
        <OfflineSyncCards />
      </div>
      <span className="relative z-[2] cs-meta text-[9px] text-white/40"><RefreshCw size={10} className="mr-2 inline" aria-hidden="true" />Queue: Online 0 pending · Offline 3 queued locally · Batch limit 25 events</span>
    </div>
  );
}
