import type { CSSProperties } from 'react';
import ArtboardFrame from '../components/cyber/ArtboardFrame';

/* ------------------------------------------------------------------ canvas + lanes */
const W = 2400;
const H = 1520;

interface Lane {
  name: string;
  sub: string;
  y: number;
  h: number;
}

const LANES: Lane[] = [
  { name: 'Public Visitor', sub: 'Marketing site', y: 160, h: 220 },
  { name: 'Store Admin', sub: 'Web Dashboard · Full access', y: 380, h: 360 },
  { name: 'Store Manager', sub: 'Web Dashboard · Read-only config', y: 740, h: 200 },
  { name: 'Security Guard', sub: 'Flutter Mobile App', y: 940, h: 260 },
  { name: 'Local Store PC', sub: 'Edge Engine · localhost:8000', y: 1200, h: 320 },
];

type Kind = 'screen' | 'decision' | 'event' | 'cloud' | 'fallback';

interface FNode {
  id: string;
  cx: number;
  cy: number;
  w: number;
  h: number;
  kind: Kind;
  title: string;
  sub?: string;
}

const NODES: FNode[] = [
  // Public Visitor
  { id: 'pLanding', cx: 300, cy: 270, w: 210, h: 84, kind: 'screen', title: 'Landing (W-00)', sub: 'Hero · Features · Benchmarks' },
  { id: 'pFeatures', cx: 700, cy: 270, w: 210, h: 84, kind: 'screen', title: 'Features & Benchmarks', sub: '3 pillars · target table' },
  { id: 'pForm', cx: 1080, cy: 270, w: 210, h: 84, kind: 'screen', title: 'Pilot Request Form', sub: 'Store name · email' },
  { id: 'pConfirm', cx: 1460, cy: 270, w: 210, h: 84, kind: 'screen', title: 'Confirmation State', sub: 'Request received' },

  // Store Admin (top rail y=480, bottom rail y=640)
  { id: 'aLogin', cx: 300, cy: 480, w: 210, h: 84, kind: 'screen', title: 'Web Login (W-01)', sub: 'Email · Password · Sign In' },
  { id: 'aDec', cx: 600, cy: 480, w: 170, h: 110, kind: 'decision', title: 'Role == Admin?' },
  { id: 'aLive', cx: 900, cy: 480, w: 210, h: 84, kind: 'screen', title: 'Live Grid (W-02)', sub: '2×2 CCTV · Alert Drawer' },
  { id: 'aCard', cx: 1190, cy: 480, w: 180, h: 56, kind: 'event', title: 'Alert Card · ≥85%' },
  { id: 'aModal', cx: 1480, cy: 480, w: 210, h: 84, kind: 'screen', title: 'Alert Detail Modal (W-03)', sub: 'Face snapshot · 10 s clip' },
  { id: 'aAck', cx: 1780, cy: 480, w: 210, h: 84, kind: 'screen', title: 'Acknowledge / Dismiss', sub: 'Syncs live to Grid & History' },
  { id: 'aHist', cx: 1480, cy: 640, w: 210, h: 84, kind: 'screen', title: 'Incident History (W-04)', sub: 'Filters · 6-row table' },
  { id: 'aHeat', cx: 900, cy: 640, w: 210, h: 84, kind: 'screen', title: 'Risk Heatmap (W-05)', sub: 'Floorplan · hatched zones' },
  { id: 'aCams', cx: 300, cy: 640, w: 210, h: 84, kind: 'screen', title: 'Camera & Guard Mgmt (W-06)', sub: 'Add / Rename · Guard accounts' },
  { id: 'aSignOut', cx: 300, cy: 402, w: 150, h: 30, kind: 'event', title: 'Sign Out' },
  { id: 'aNoMgr', cx: 600, cy: 398, w: 200, h: 24, kind: 'fallback', title: 'No → Manager lane ↓' },
  { id: 'aToPc', cx: 300, cy: 722, w: 260, h: 24, kind: 'event', title: 'Add / Rename Camera → updates Local Store PC ↓' },

  // Store Manager (cy 840)
  { id: 'mLogin', cx: 300, cy: 840, w: 210, h: 84, kind: 'screen', title: 'Web Login (W-01)', sub: 'Role: Manager' },
  { id: 'mDec', cx: 600, cy: 840, w: 170, h: 110, kind: 'decision', title: 'Role == Manager?' },
  { id: 'mLive', cx: 900, cy: 840, w: 210, h: 84, kind: 'screen', title: 'Live Grid (W-02)', sub: 'Camera / Guard edit hidden' },
  { id: 'mModal', cx: 1180, cy: 840, w: 210, h: 84, kind: 'screen', title: 'Alert Detail (W-03)' },
  { id: 'mHist', cx: 1460, cy: 840, w: 210, h: 84, kind: 'screen', title: 'Incident History (W-04)' },
  { id: 'mHeat', cx: 1740, cy: 840, w: 210, h: 84, kind: 'screen', title: 'Risk Heatmap (W-05)' },

  // Security Guard (cy 1070; off-duty row cy 1168)
  { id: 'gLogin', cx: 300, cy: 1070, w: 210, h: 84, kind: 'screen', title: 'Mobile Login (W-07)', sub: 'Emblem · Email · Sign In' },
  { id: 'gHome', cx: 600, cy: 1070, w: 210, h: 84, kind: 'screen', title: 'Guard Home (W-08)', sub: 'On Duty toggle · alert stack' },
  { id: 'gDec', cx: 900, cy: 1070, w: 170, h: 110, kind: 'decision', title: 'On Duty?' },
  { id: 'gOff', cx: 900, cy: 1168, w: 240, h: 50, kind: 'fallback', title: 'No (Off Duty) · excluded from live alerts' },
  { id: 'gTrig', cx: 1200, cy: 1070, w: 230, h: 64, kind: 'event', title: 'Trigger · Socket.IO (foreground)', sub: 'FCM HTTP v1 (background wake-up)' },
  { id: 'gSilent', cx: 1500, cy: 1070, w: 210, h: 84, kind: 'screen', title: 'Silent Haptic Alert (W-09)', sub: 'Face snapshot · 10 s clip' },
  { id: 'gAct', cx: 1790, cy: 1070, w: 170, h: 110, kind: 'decision', title: 'Guard action?' },
  { id: 'gAck', cx: 2050, cy: 1070, w: 210, h: 84, kind: 'screen', title: 'Acknowledge / Dismiss' },
  { id: 'gHistory', cx: 2050, cy: 1165, w: 210, h: 56, kind: 'screen', title: 'Guard History (W-10)' },

  // Local Store PC (cy 1360; lower row cy 1480)
  { id: 'eSetup', cx: 300, cy: 1360, w: 210, h: 84, kind: 'screen', title: 'Setup Login & Pair (W-11)', sub: 'Pairing key RG-01-JOHAR' },
  { id: 'eCams', cx: 620, cy: 1360, w: 210, h: 84, kind: 'screen', title: 'Add / Rename RTSP (W-12)', sub: 'MediaMTX + Auto-Reconnect' },
  { id: 'eAI', cx: 950, cy: 1360, w: 210, h: 84, kind: 'screen', title: 'AI Loop', sub: 'YOLOv8 · ByteTrack · MediaPipe Pose' },
  { id: 'eDec', cx: 1270, cy: 1360, w: 170, h: 110, kind: 'decision', title: 'Valid pose & score ≥85%?' },
  { id: 'eSkip', cx: 1270, cy: 1480, w: 240, h: 50, kind: 'fallback', title: 'Safely skipped · face detector OFF' },
  { id: 'eFace', cx: 1600, cy: 1360, w: 200, h: 84, kind: 'screen', title: 'YuNet Best Face Crop + 10 s Clip', sub: '3–5 s buffer · upper-body fallback' },
  { id: 'eNet', cx: 1900, cy: 1360, w: 170, h: 110, kind: 'decision', title: 'Internet Online?' },
  { id: 'eQueue', cx: 1900, cy: 1480, w: 220, h: 50, kind: 'fallback', title: 'Local Offline Sync Queue' },
  { id: 'eHist', cx: 2180, cy: 1480, w: 200, h: 50, kind: 'screen', title: 'Sync as Historical Log Only', sub: 'No old vibration spam' },
  { id: 'eCloud', cx: 2180, cy: 1360, w: 200, h: 64, kind: 'cloud', title: 'Cloud Backend', sub: 'Node.js + MongoDB · Socket.IO' },
];

type Tone = 'solid' | 'rose' | 'teal';

interface Edge {
  id: string;
  d: string;
  tone?: Tone;
  dashed?: boolean;
  bothWays?: boolean;
  label?: { x: number; y: number; text: string; w?: number; tone?: Tone };
}

const EDGES: Edge[] = [
  // Public Visitor
  { id: 'e-p1', d: 'M405 270 H595', label: { x: 500, y: 270, text: 'Explore / CTA', w: 116 } },
  { id: 'e-p2', d: 'M805 270 H975', label: { x: 890, y: 270, text: 'Request Pilot', w: 104 } },
  { id: 'e-p3', d: 'M1185 270 H1355', label: { x: 1270, y: 270, text: 'Submit', w: 64 } },

  // Store Admin
  { id: 'e-a1', d: 'M405 480 H515' },
  { id: 'e-a2', d: 'M685 480 H795', label: { x: 740, y: 480, text: 'Yes', w: 40 } },
  { id: 'e-a3', d: 'M1005 480 H1100' },
  { id: 'e-a4', d: 'M1280 480 H1375', label: { x: 1328, y: 480, text: 'Opens', w: 60 } },
  { id: 'e-a5', d: 'M1480 522 V598', bothWays: true, label: { x: 1560, y: 560, text: 'Review ↔ History', w: 130 } },
  { id: 'e-a6', d: 'M1780 522 V640 H1585', label: { x: 1690, y: 640, text: 'Status syncs → History', w: 170 } },
  { id: 'e-a7', d: 'M1780 438 V418 H860 V438', label: { x: 1120, y: 418, text: 'Live sync: status → Grid', w: 180 } },
  { id: 'e-a8', d: 'M900 522 V598', label: { x: 1010, y: 560, text: 'Sidebar · Heatmap', w: 128 } },
  { id: 'e-a9', d: 'M1005 640 H1375', label: { x: 1190, y: 640, text: 'Click Aisle', w: 96 } },
  { id: 'e-a10', d: 'M600 535 V566 H300 V598', label: { x: 450, y: 566, text: 'Admin nav → Cameras & Guards', w: 210 } },
  { id: 'e-a11', d: 'M300 682 V710', tone: 'teal', dashed: true },
  { id: 'e-a12', d: 'M300 417 V438' },
  { id: 'e-a13', d: 'M600 425 V410', tone: 'rose', dashed: true },

  // Store Manager
  { id: 'e-m1', d: 'M405 840 H515' },
  { id: 'e-m2', d: 'M685 840 H795', label: { x: 740, y: 840, text: 'Yes', w: 40 } },
  { id: 'e-m3', d: 'M1005 840 H1075', bothWays: true },
  { id: 'e-m4', d: 'M1285 840 H1355', bothWays: true },
  { id: 'e-m5', d: 'M1565 840 H1635', bothWays: true },

  // Security Guard
  { id: 'e-g1', d: 'M405 1070 H495' },
  { id: 'e-g2', d: 'M705 1070 H815' },
  { id: 'e-g3', d: 'M985 1070 H1085', label: { x: 1035, y: 1042, text: 'Yes · On Duty', w: 96 } },
  { id: 'e-g4', d: 'M900 1125 V1143', tone: 'rose', dashed: true, label: { x: 960, y: 1130, text: 'No', w: 28, tone: 'rose' } },
  { id: 'e-g5', d: 'M1315 1070 H1395' },
  { id: 'e-g6', d: 'M1605 1070 H1705' },
  { id: 'e-g7', d: 'M1875 1070 H1945', label: { x: 1895, y: 1042, text: 'Ack / Dismiss', w: 88 } },
  { id: 'e-g8', d: 'M2050 1112 V1137' },
  { id: 'e-g9', d: 'M2155 1165 H2200 V1328', tone: 'teal', dashed: true, label: { x: 2196, y: 1150, text: 'Live update', w: 80, tone: 'teal' } },
  { id: 'e-mg', d: 'M195 640 H180 V1000 H300 V1028', label: { x: 430, y: 1000, text: 'Manage Guard Account', w: 150 } },

  // Local Store PC
  { id: 'e-e1', d: 'M405 1360 H515' },
  { id: 'e-e2', d: 'M725 1360 H855' },
  { id: 'e-e3', d: 'M1045 1360 H1185' },
  { id: 'e-e4', d: 'M1355 1360 H1500', label: { x: 1427, y: 1340, text: 'Yes · ≥85%', w: 86 } },
  { id: 'e-e5', d: 'M1270 1415 V1455', tone: 'rose', dashed: true, label: { x: 1385, y: 1437, text: 'No · <85% / incomplete pose', w: 190, tone: 'rose' } },
  { id: 'e-e6', d: 'M1700 1360 H1815' },
  { id: 'e-e7', d: 'M1985 1360 H2080', label: { x: 2032, y: 1340, text: 'Yes', w: 36 } },
  { id: 'e-e8', d: 'M1900 1415 V1455', tone: 'rose', dashed: true, label: { x: 1962, y: 1436, text: 'No · Offline', w: 84, tone: 'rose' } },
  { id: 'e-e9', d: 'M2010 1480 H2080', tone: 'rose', dashed: true, label: { x: 2045, y: 1462, text: 'Reconnect', w: 66, tone: 'rose' } },
  { id: 'e-e10', d: 'M2120 1328 V1250 H1500 V1112', tone: 'teal', dashed: true, label: { x: 1800, y: 1250, text: 'FCM / Socket.IO → Guard W-09', w: 190, tone: 'teal' } },
  { id: 'e-e11', d: 'M2260 1328 V398 H840 V438', tone: 'teal', dashed: true, label: { x: 1500, y: 398, text: 'Socket.IO → Web Dashboard W-02', w: 210, tone: 'teal' } },
];

/* ------------------------------------------------------------------ rendering helpers */
const TONE_STROKE: Record<Tone, string> = {
  solid: '#111827',
  rose: '#E11D48',
  teal: '#0F766E',
};

const TONE_MARKER: Record<Tone, string> = {
  solid: 'url(#flow-arrow)',
  rose: 'url(#flow-arrow-rose)',
  teal: 'url(#flow-arrow-teal)',
};

function nodeStyle(n: FNode): CSSProperties {
  return {
    position: 'absolute',
    left: n.cx - n.w / 2,
    top: n.cy - n.h / 2,
    width: n.w,
    height: n.h,
  };
}

function NodeView({ n }: { n: FNode }) {
  if (n.kind === 'decision') {
    return (
      <div style={nodeStyle(n)} className="flex items-center justify-center" data-node={n.id}>
        <svg width={n.w} height={n.h} className="absolute inset-0 block" aria-hidden="true">
          <polygon points={`${n.w / 2},1 ${n.w - 1},${n.h / 2} ${n.w / 2},${n.h - 1} 1,${n.h / 2}`} fill="#FFFBEB" stroke="#B45309" strokeWidth="1.5" />
        </svg>
        <span className="relative px-6 text-center text-[12px] font-bold leading-tight text-[#78350F]">{n.title}</span>
      </div>
    );
  }
  if (n.kind === 'event') {
    return (
      <div style={nodeStyle(n)} className="flex flex-col items-center justify-center rounded-full border-[1.5px] border-solid border-[#10B981] bg-[#ECFDF5] px-4 text-center" data-node={n.id}>
        <span className="text-[12px] font-bold leading-tight text-[#065F46]">{n.title}</span>
        {n.sub ? <span className="text-[10px] leading-tight text-[#047857]">{n.sub}</span> : null}
      </div>
    );
  }
  if (n.kind === 'fallback') {
    return (
      <div style={nodeStyle(n)} className="flex flex-col items-center justify-center border-[1.5px] border-dashed border-[#E11D48] bg-[#FFF1F2] px-3 text-center" data-node={n.id}>
        <span className="text-[11px] font-semibold leading-tight text-[#9F1239]">{n.title}</span>
      </div>
    );
  }
  if (n.kind === 'cloud') {
    return (
      <div style={nodeStyle(n)} className="flex flex-col items-center justify-center border-[1.5px] border-solid border-[#111827] bg-[#111827] px-3 text-center" data-node={n.id}>
        <span className="text-[13px] font-bold leading-tight text-[#FFFFFF]">{n.title}</span>
        {n.sub ? <span className="text-[10px] leading-tight text-[#A7F3D0]">{n.sub}</span> : null}
      </div>
    );
  }
  return (
    <div style={nodeStyle(n)} className="flex flex-col items-center justify-center border-[1.5px] border-solid border-[#111827] bg-[#FFFFFF] px-3 text-center" data-node={n.id}>
      <span className="text-[13px] font-bold leading-tight text-[#111827]">{n.title}</span>
      {n.sub ? <span className="mt-1 text-[10px] leading-tight text-[#4B5563]">{n.sub}</span> : null}
    </div>
  );
}

function EdgeLabel({ x, y, text, w = 100, tone = 'solid' }: { x: number; y: number; text: string; w?: number; tone?: Tone }) {
  const color = tone === 'rose' ? '#9F1239' : tone === 'teal' ? '#0F766E' : '#111827';
  const border = tone === 'rose' ? '#E11D48' : tone === 'teal' ? '#0F766E' : '#9CA3AF';
  return (
    <div
      className="absolute flex items-center justify-center rounded-full border-[1px] border-solid bg-[#FFFFFF] text-[10.5px] font-semibold leading-none"
      style={{ left: x - w / 2, top: y - 10, width: w, height: 20, color, borderColor: border }}
    >
      {text}
    </div>
  );
}

function FlowArtboard() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#FFFFFF] text-[#111827]" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
      {/* Header */}
      <div className="absolute left-0 right-0 top-0 h-[150px] border-b-[1px] border-solid border-[#E5E7EB] bg-[#FFFFFF]" />
      <div className="absolute left-[60px] top-[36px] flex flex-col gap-2">
        <span className="text-[13px] font-bold tracking-[0.18em] text-[#065F46]">RETAILGUARD · GROUP F26CS189</span>
        <span className="text-[38px] font-bold leading-tight text-[#111827]">End-to-End Navigation &amp; Event Flow</span>
        <span className="text-[14px] text-[#4B5563]">Use &amp; navigation flow across five swimlanes · Lahore Mart — Johar Town (Store #RG-01) · sample data</span>
      </div>

      {/* Legend (top-right) */}
      <div className="absolute right-[60px] top-[28px] flex w-[560px] flex-col gap-3 border-[1px] border-solid border-[#D1D5DB] bg-[#FFFFFF] p-4" data-legend="true">
        <span className="text-[11px] font-bold tracking-[0.14em] text-[#374151]">LEGEND</span>
        <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-[12px] text-[#111827]">
          <div className="flex items-center gap-3"><span className="inline-block h-[22px] w-[40px] border-[1.5px] border-solid border-[#111827] bg-[#FFFFFF]" /> Screen Node</div>
          <div className="flex items-center gap-3"><svg width="40" height="22" aria-hidden="true"><polygon points="20,1 39,11 20,21 1,11" fill="#FFFBEB" stroke="#B45309" strokeWidth="1.5" /></svg> Decision Diamond</div>
          <div className="flex items-center gap-3"><span className="inline-block h-[20px] w-[40px] rounded-full border-[1.5px] border-solid border-[#10B981] bg-[#ECFDF5]" /> System Event / Real-Time Trigger</div>
          <div className="flex items-center gap-3"><svg width="40" height="22" aria-hidden="true"><line x1="0" y1="11" x2="40" y2="11" stroke="#E11D48" strokeWidth="1.6" strokeDasharray="6 5" /></svg> Offline / Fallback Dashed Path</div>
        </div>
        <span className="text-[11px] text-[#4B5563]">Teal dashed arrows = cross-lane real-time pushes (Socket.IO / FCM HTTP v1). Targets only: &lt;2,000 ms delivery, &gt;85% accuracy.</span>
      </div>

      {/* Lanes */}
      {LANES.map((lane, i) => (
        <div key={lane.name} className="absolute left-0 right-0" style={{ top: lane.y, height: lane.h, background: i % 2 === 0 ? '#FFFFFF' : '#F9FAFB', borderTop: '1px solid #D1D5DB' }}>
          <div className="absolute left-0 top-0 flex h-full w-[170px] flex-col justify-center gap-1 border-r-[1px] border-solid border-[#D1D5DB] bg-[#F3F4F6] px-5">
            <span className="text-[15px] font-bold leading-tight text-[#111827]">{lane.name}</span>
            <span className="text-[11px] leading-tight text-[#4B5563]">{lane.sub}</span>
          </div>
        </div>
      ))}

      {/* Edges */}
      <svg className="absolute left-0 top-0" width={W} height={H} aria-hidden="true">
        <defs>
          <marker id="flow-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill="#111827" />
          </marker>
          <marker id="flow-arrow-rose" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill="#E11D48" />
          </marker>
          <marker id="flow-arrow-teal" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill="#0F766E" />
          </marker>
        </defs>
        {EDGES.map((e) => {
          const tone: Tone = e.tone ?? 'solid';
          const marker = TONE_MARKER[tone];
          return (
            <path
              key={e.id}
              d={e.d}
              fill="none"
              stroke={TONE_STROKE[tone]}
              strokeWidth={1.8}
              strokeLinejoin="round"
              strokeDasharray={e.dashed ? '7 5' : undefined}
              markerEnd={marker}
              markerStart={e.bothWays ? marker : undefined}
              data-edge={e.id}
            />
          );
        })}
      </svg>

      {/* Edge labels */}
      {EDGES.filter((e) => e.label).map((e) => (
        <EdgeLabel key={`${e.id}-label`} x={e.label!.x} y={e.label!.y} text={e.label!.text} w={e.label!.w} tone={e.label!.tone} />
      ))}

      {/* Nodes */}
      {NODES.map((n) => (
        <NodeView key={n.id} n={n} />
      ))}
    </div>
  );
}

/** /#/flow — one crisp 2400×1520 Use & Navigation Flow artboard. */
export default function FlowPage() {
  return (
    <div className="min-h-screen overflow-auto bg-[#E5E7EB] p-10">
      <ArtboardFrame
        frameName="RetailGuard — Complete Use & Navigation Flow"
        id="FLOW"
        role="End-to-End Navigation & Event Flow"
        width={2400}
        height={H}
        background="#FFFFFF"
        labelClass="text-[#111827]"
        subLabelClass="text-[#4B5563]"
      >
        <FlowArtboard />
      </ArtboardFrame>
    </div>
  );
}
