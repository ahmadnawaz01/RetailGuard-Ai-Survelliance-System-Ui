import { WfBox, WfX, WfBBox, WfLine, WfButton, WfInput, WfSidebar, WfTopBar, WfNote, WfBadge, WfMenuIcon } from './primitives';
import { CAMERAS, INCIDENTS, BENCHMARKS, GUARDS } from '../data/mockData';

/* ---------------------------------------------------------- W-00A Landing Desktop */
export function WfLandingDesktop() {
  return (
    <div className="relative flex h-full w-full flex-col bg-[#FFFFFF]">
      {/* Fixed nav bar */}
      <header className="absolute left-0 right-0 top-0 z-[5] flex h-[72px] items-center justify-between border-b-[1.5px] border-solid border-[#111111] bg-[#FFFFFF] px-16">
        <div className="flex items-center gap-3">
          <WfBox className="h-8 w-8" />
          <span className="text-[16px] font-bold text-[#111111]">RetailGuard</span>
        </div>
        <nav className="flex items-center gap-8 text-[13px] text-[#111111]">
          <span>Architecture</span><span>Features</span><span>Benchmarks</span><span>Flow</span>
        </nav>
        <WfButton primary className="h-10 px-5">Request Pilot</WfButton>
      </header>

      {/* 100vh split hero */}
      <section className="mt-[72px] grid h-[900px] grid-cols-2 items-center gap-16 px-16">
        <div className="flex flex-col gap-6">
          <WfBox className="inline-flex w-fit px-3 py-1 text-[11px]">HYBRID EDGE + CLOUD · F26CS189</WfBox>
          <div className="flex flex-col gap-3">
            <WfLine h={44} w="92%" />
            <WfLine h={44} w="78%" />
            <WfLine h={44} w="60%" />
          </div>
          <WfNote>Headline: “Calm security that reads behavior—not faces.” (italic accent word)</WfNote>
          <div className="flex flex-col gap-2">
            <WfLine h={8} w="90%" />
            <WfLine h={8} w="82%" />
          </div>
          <div className="flex gap-4">
            <WfButton primary className="h-12 px-8 text-[14px]">Explore Dashboard</WfButton>
            <WfButton className="h-12 px-8 text-[14px]">View Flow</WfButton>
          </div>
        </div>
        <WfBox className="flex h-[620px] flex-col gap-4 p-6" dashed fill="paper">
          <span className="text-[12px] font-semibold text-[#444444]">Abstract glass mockup box</span>
          <WfX label="CCTV feed · CAM-01" className="h-[380px] w-full" />
          <div className="flex justify-between">
            <WfBadge strong>91% suspicion</WfBadge>
            <WfBadge>1,380 ms latency</WfBadge>
          </div>
        </WfBox>
      </section>

      {/* 3-column feature grid */}
      <section className="flex flex-col gap-10 px-16 py-20">
        <span className="text-[12px] font-bold tracking-widest text-[#111111]">FEATURES</span>
        <div className="grid grid-cols-3 gap-10">
          {['Behavior Over Biometrics', 'Sub-2s Silent Alerts', 'Edge-First Offline Sync'].map((t) => (
            <WfBox key={t} className="flex flex-col gap-5 p-10">
              <WfBox className="h-14 w-14" fill="paper" />
              <span className="text-[22px] font-bold text-[#111111]">{t}</span>
              <WfLine h={8} />
              <WfLine h={8} w="85%" />
              <WfLine h={8} w="70%" />
            </WfBox>
          ))}
        </div>
      </section>

      {/* Benchmark table */}
      <section className="flex flex-col gap-6 px-16 pb-20">
        <span className="text-[12px] font-bold tracking-widest text-[#111111]">BENCHMARKS · TARGETS (NOT TEST RESULTS)</span>
        <WfBox className="flex flex-col">
          <div className="grid grid-cols-4 border-b-[1.5px] border-solid border-[#111111] bg-[#F4F4F4] px-6 py-3 text-[12px] font-bold text-[#111111]">
            <span>Metric / Spec</span><span>Target Value</span><span>Module Owner</span><span>Status</span>
          </div>
          {BENCHMARKS.map((b) => (
            <div key={b.metric} className="grid grid-cols-4 border-b border-solid border-[#E5E5E5] px-6 py-3 text-[12px] text-[#111111] last:border-b-0">
              <span>{b.metric}</span><span>{b.target}</span><span>{b.owner}</span><span>{b.status}</span>
            </div>
          ))}
        </WfBox>
      </section>

      {/* Centered pilot CTA */}
      <section className="flex flex-col items-center gap-6 border-t-[1.5px] border-solid border-[#111111] px-16 py-24 text-center">
        <span className="text-[44px] font-bold text-[#111111]">Proactive vigilance, quietly engineered.</span>
        <WfNote>Pilot CTA section · centered</WfNote>
        <div className="flex w-[640px] gap-3">
          <WfInput label="Work email" value="you@store.pk" className="flex-1" />
          <WfButton primary className="mt-6 h-10 px-6">Request Pilot</WfButton>
        </div>
      </section>

      {/* Minimal footer */}
      <footer className="mt-auto flex items-center justify-between border-t-[1.5px] border-solid border-[#111111] px-16 py-8 text-[12px] text-[#444444]">
        <span>RetailGuard · Group F26CS189 · UCP BSCS FYP · Behavior-Only Privacy</span>
        <span>Ms. Rabia Arshad · Advisor</span>
      </footer>
    </div>
  );
}

/* ---------------------------------------------------------- W-00B Landing Mobile */
export function WfLandingMobile() {
  return (
    <div className="flex h-full w-full flex-col gap-6 bg-[#FFFFFF] p-6">
      <div className="flex items-center justify-between">
        <span className="text-[16px] font-bold text-[#111111]">RetailGuard</span>
        <WfMenuIcon />
      </div>
      <WfBox className="px-3 py-1 text-[10px] w-fit">HYBRID EDGE + CLOUD · F26CS189</WfBox>
      <div className="flex flex-col gap-3">
        <WfLine h={34} />
        <WfLine h={34} w="80%" />
        <WfLine h={34} w="60%" />
      </div>
      <WfNote>Headline: behavior—not faces</WfNote>
      <WfLine h={8} />
      <WfLine h={8} w="85%" />
      <WfButton primary className="h-12 text-[14px]">Explore Dashboard</WfButton>
      <WfButton className="h-12 text-[14px]">View Flow</WfButton>
      <WfX label="Abstract mockup" className="h-[200px] w-full" />
      {['Behavior Over Biometrics', 'Sub-2s Silent Alerts', 'Edge-First Offline Sync'].map((t) => (
        <WfBox key={t} className="flex flex-col gap-3 p-5">
          <span className="text-[16px] font-bold text-[#111111]">{t}</span>
          <WfLine h={8} />
          <WfLine h={8} w="70%" />
        </WfBox>
      ))}
      <WfBox className="flex flex-col gap-2 p-5">
        <span className="text-[12px] font-bold text-[#111111]">Benchmark targets</span>
        {BENCHMARKS.slice(0, 3).map((b) => (
          <div key={b.metric} className="flex justify-between border-b border-solid border-[#E5E5E5] py-2 text-[11px] text-[#111111]"><span>{b.metric}</span><span>{b.target}</span></div>
        ))}
      </WfBox>
      <WfButton primary className="mt-auto h-12 text-[14px]">Join Store Pilot</WfButton>
    </div>
  );
}

/* ---------------------------------------------------------- W-01 Web Login */
export function WfWebLogin() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-[#FFFFFF]">
      <WfBox className="flex w-[460px] flex-col gap-6 p-12">
        <span className="text-[28px] font-bold text-[#111111]">Sign in to RetailGuard</span>
        <WfInput label="Email" value="tariq.mahmood@lahoremart.pk" />
        <WfInput label="Password" value="••••••••••••" />
        <WfNote>Role hint: Admin (full access) · Manager (read-only config)</WfNote>
        <WfButton primary className="h-12 text-[14px]">Sign In</WfButton>
      </WfBox>
    </div>
  );
}

/* ---------------------------------------------------------- W-02 Live Grid */
export function WfLiveGrid() {
  return (
    <div className="flex h-full w-full bg-[#FFFFFF]">
      <WfSidebar active="Live" />
      <div className="flex min-w-0 flex-1 flex-col">
        <WfTopBar title="Live Monitoring Grid" />
        <div className="flex min-h-0 flex-1 gap-6 p-6">
          <div className="grid flex-1 grid-cols-2 gap-5">
            {CAMERAS.map((cam) => (
              <div key={cam.id} className="flex flex-col gap-2">
                <div className="flex items-center justify-between text-[11px] text-[#111111]">
                  <span className="font-bold">{cam.id} · {cam.zone}</span>
                  <WfBadge strong={cam.status === 'Online'}>{cam.status === 'Online' ? `Online · ${cam.fps} FPS` : 'Reconnecting · 2/5'}</WfBadge>
                </div>
                <div className="relative">
                  <WfX label="CCTV feed" className="h-[230px] w-full" />
                  {cam.status === 'Online' ? <WfBBox label="person 0.94" className="left-[38%] top-[30%] h-[40%] w-[18%]" /> : null}
                </div>
              </div>
            ))}
          </div>
          <WfBox className="flex w-[300px] shrink-0 flex-col gap-4 p-4" fill="paper">
            <span className="text-[14px] font-bold text-[#111111]">Live Alert Drawer</span>
            {INCIDENTS.slice(0, 3).map((inc) => (
              <WfBox key={inc.id} className="flex flex-col gap-2 p-3">
                <div className="flex justify-between text-[11px] text-[#111111]"><span className="font-bold">{inc.zone}</span><span>Score {inc.score}% ≥85%</span></div>
                <WfX label="Face snapshot" className="h-[90px] w-full" />
                <span className="text-[10px] text-[#444444]">Status: {inc.status}</span>
              </WfBox>
            ))}
          </WfBox>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------- W-03 Alert Detail / Review Modal */
export function WfAlertModal() {
  const inc = INCIDENTS[0];
  return (
    <div className="relative h-full w-full bg-[#FFFFFF]">
      <div className="absolute inset-0">
        <WfLiveGrid />
      </div>
      <div className="absolute inset-0 bg-[rgba(0,0,0,0.55)]" />
      <div className="absolute inset-0 flex items-center justify-center">
        <WfBox className="flex w-[980px] flex-col gap-6 bg-[#FFFFFF] p-10">
          <div className="flex items-start justify-between">
            <div className="flex flex-col gap-1">
              <span className="text-[13px] text-[#444444]">Zone</span>
              <span className="text-[26px] font-bold text-[#111111]">{inc.zone}</span>
              <span className="text-[13px] text-[#111111]">Timestamp {inc.time} PKT · {inc.id}</span>
            </div>
            <WfBadge strong>Pending Review</WfBadge>
          </div>
          <div className="grid grid-cols-[320px_1fr] gap-8">
            <div className="flex flex-col gap-3">
              <WfX label="EVENT-TRIGGERED FACE SNAPSHOT · HUMAN REVIEW ONLY" className="h-[300px] w-full" />
              <WfNote>Upper-body crop fallback if face is occluded</WfNote>
              <div className="flex items-center gap-3 text-[13px] text-[#111111]"><span className="font-bold">Score</span><span>{inc.score}%</span></div>
            </div>
            <div className="flex flex-col gap-4">
              <WfX label="10 s evidence clip player" className="h-[300px] w-full" />
              <div className="flex items-center gap-3">
                <WfBox className="h-8 w-8 shrink-0 text-center text-[12px] leading-[28px]">▶</WfBox>
                <WfBox className="h-3 flex-1"><div className="h-full w-[40%] bg-[#111111]" /></WfBox>
                <span className="text-[12px] text-[#111111]">00:04 / 00:10</span>
              </div>
              <WfBox className="inline-flex w-fit px-4 py-2 text-[12px] text-[#111111]">Restricted Link expires in 14:32</WfBox>
            </div>
          </div>
          <div className="flex justify-end gap-4">
            <WfButton className="h-12 w-[200px] text-[14px]">Dismiss</WfButton>
            <WfButton primary className="h-12 w-[200px] text-[14px]">Acknowledge</WfButton>
          </div>
        </WfBox>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------- W-04 History & Filters */
export function WfHistory() {
  return (
    <div className="flex h-full w-full bg-[#FFFFFF]">
      <WfSidebar active="History" />
      <div className="flex min-w-0 flex-1 flex-col">
        <WfTopBar title="Incident History & Filters" />
        <div className="flex flex-col gap-5 p-6">
          <div className="grid grid-cols-4 gap-4">
            <WfInput label="Search" value="INC-, zone, TRK-" />
            <WfInput label="Date range" value="Last 7 days" />
            <WfInput label="Camera zone" value="All zones" />
            <WfInput label="Review status" value="All statuses" />
          </div>
          <WfBox className="flex flex-col">
            <div className="grid grid-cols-[90px_1.6fr_0.8fr_1fr_1fr_1fr_100px] border-b-[1.5px] border-solid border-[#111111] bg-[#F4F4F4] px-4 py-3 text-[11px] font-bold text-[#111111]">
              <span>Thumb</span><span>Zone</span><span>Score</span><span>Trigger</span><span>Time PKT</span><span>Status</span><span>Action</span>
            </div>
            {INCIDENTS.map((inc) => (
              <div key={inc.id} className="grid grid-cols-[90px_1.6fr_0.8fr_1fr_1fr_1fr_100px] items-center border-b border-solid border-[#E5E5E5] px-4 py-3 text-[12px] text-[#111111]">
                <WfX label="" className="h-[40px] w-[56px]" />
                <span>{inc.zone}</span><span>{inc.score}%</span><span>{inc.trigger}</span><span>{inc.time}</span><span>{inc.status}</span>
                <WfButton className="h-8 w-20 text-[11px]">View</WfButton>
              </div>
            ))}
          </WfBox>
          <div className="flex items-center justify-between text-[12px] text-[#111111]">
            <span>Showing 1–6 of 14</span>
            <div className="flex gap-2"><WfButton className="h-8 w-20 text-[11px]">Prev</WfButton><WfButton primary className="h-8 w-8 text-[11px]">1</WfButton><WfButton className="h-8 w-8 text-[11px]">2</WfButton><WfButton className="h-8 w-20 text-[11px]">Next</WfButton></div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------- W-05 Risk Heatmap */
export function WfHeatmap() {
  return (
    <div className="flex h-full w-full bg-[#FFFFFF]">
      <WfSidebar active="Heatmap" />
      <div className="flex min-w-0 flex-1 flex-col">
        <WfTopBar title="Risk Heatmap" />
        <div className="flex flex-1 gap-6 p-6">
          <WfBox className="flex flex-1 flex-col gap-4 p-6">
            <span className="text-[14px] font-bold text-[#111111]">Floorplan · aisle grid</span>
            <svg viewBox="0 0 800 500" className="block h-[560px] w-full" role="img" aria-label="Floorplan with hatched risk zones">
              <defs>
                <pattern id="wf-hatch-high" width="8" height="8" patternUnits="userSpaceOnUse">
                  <line x1="0" y1="0" x2="0" y2="8" stroke="#111111" strokeWidth="1.2" />
                </pattern>
                <pattern id="wf-hatch-med" width="10" height="10" patternUnits="userSpaceOnUse">
                  <line x1="0" y1="10" x2="10" y2="0" stroke="#444444" strokeWidth="1" />
                </pattern>
              </defs>
              <rect x="10" y="10" width="780" height="480" fill="#FFFFFF" stroke="#111111" strokeWidth="1.5" />
              <rect x="40" y="40" width="160" height="180" fill="#FFFFFF" stroke="#111111" strokeWidth="1" />
              <rect x="220" y="40" width="160" height="180" fill="url(#wf-hatch-high)" stroke="#111111" strokeWidth="1" />
              <rect x="400" y="40" width="160" height="180" fill="url(#wf-hatch-high)" stroke="#111111" strokeWidth="1" />
              <rect x="580" y="40" width="180" height="180" fill="#FFFFFF" stroke="#111111" strokeWidth="1" />
              <rect x="40" y="260" width="160" height="200" fill="url(#wf-hatch-med)" stroke="#111111" strokeWidth="1" />
              <rect x="220" y="260" width="340" height="200" fill="url(#wf-hatch-med)" stroke="#111111" strokeWidth="1" />
              <rect x="580" y="260" width="180" height="200" fill="#FFFFFF" stroke="#111111" strokeWidth="1" />
              {['Aisle 1', 'Aisle 2 · High', 'Aisle 4 · High', 'Aisle 3', 'Aisle 6 · Med', 'Main Exit · Med', 'Aisle 5'].map((t, i) => {
                const pos = [[50, 70], [230, 70], [410, 70], [590, 70], [50, 290], [230, 290], [590, 290]][i];
                return <text key={t} x={pos[0]} y={pos[1]} fontSize="14" fill="#111111" fontFamily="system-ui, sans-serif">{t}</text>;
              })}
              {[[300, 170], [470, 170], [300, 400], [560, 420]].map(([x, y], i) => (
                <g key={`cam-${i}`}><circle cx={x} cy={y} r="7" fill="#FFFFFF" stroke="#111111" strokeWidth="2" /><text x={x + 12} y={y + 4} fontSize="11" fill="#111111">CAM-0{i + 1}</text></g>
              ))}
            </svg>
          </WfBox>
          <div className="flex w-[300px] shrink-0 flex-col gap-4">
            <WfBox className="flex flex-col gap-3 p-5">
              <span className="text-[14px] font-bold text-[#111111]">Legend</span>
              <div className="flex items-center gap-3 text-[12px]"><svg width="32" height="16" className="block border-[1.5px] border-solid border-[#111111]" aria-hidden="true"><defs><pattern id="wf-legend-hatch" width="6" height="6" patternUnits="userSpaceOnUse"><line x1="0" y1="6" x2="6" y2="0" stroke="#111111" strokeWidth="1" /></pattern></defs><rect width="32" height="16" fill="url(#wf-legend-hatch)" /></svg> High (dense hatch)</div>
              <div className="flex items-center gap-3 text-[12px]"><span className="inline-block h-4 w-8 border-[1.5px] border-solid border-[#111111]" /> Medium / Low (light)</div>
            </WfBox>
            <WfBox className="flex flex-col gap-3 p-5" fill="paper">
              <span className="text-[14px] font-bold text-[#111111]">Summary card</span>
              <WfLine h={8} /><WfLine h={8} w="80%" /><WfLine h={8} w="60%" />
              <WfNote>Sample KPIs: 14 alerts · Aisle 2 top zone · 11% sample false alarm</WfNote>
            </WfBox>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------- W-06 Camera & Guard Management */
export function WfCamerasGuards() {
  return (
    <div className="flex h-full w-full bg-[#FFFFFF]">
      <WfSidebar active="Cameras" />
      <div className="flex min-w-0 flex-1 flex-col">
        <WfTopBar title="Camera & Guard Management" />
        <div className="flex flex-col gap-5 p-6">
          <div className="flex items-center gap-2">
            <WfButton primary className="h-9 px-5 text-[12px]">Cameras</WfButton>
            <WfButton className="h-9 px-5 text-[12px]">Guards</WfButton>
            <WfButton className="ml-auto h-9 px-5 text-[12px]">+ Add Camera</WfButton>
          </div>
          <WfBox className="flex flex-col">
            <div className="grid grid-cols-[110px_1.4fr_1.8fr_150px_150px_170px] border-b-[1.5px] border-solid border-[#111111] bg-[#F4F4F4] px-4 py-3 text-[11px] font-bold text-[#111111]">
              <span>Camera</span><span>Zone</span><span>RTSP URL (masked)</span><span>Health</span><span>Auto-Reconnect</span><span>Actions</span>
            </div>
            {CAMERAS.map((cam) => (
              <div key={cam.id} className="grid grid-cols-[110px_1.4fr_1.8fr_150px_150px_170px] items-center border-b border-solid border-[#E5E5E5] px-4 py-3 text-[12px] text-[#111111]">
                <span>{cam.id}</span><span>{cam.zone}</span><span className="text-[11px]">{cam.rtspMasked}</span>
                <WfBadge strong={cam.status === 'Online'}>{cam.status}</WfBadge>
                <div className="flex h-6 w-12 items-center border-[1.5px] border-solid border-[#111111] px-0.5"><div className={`h-4 w-4 bg-[#111111] ${cam.autoReconnect ? 'translate-x-6' : ''}`} /></div>
                <div className="flex gap-2"><WfButton className="h-7 px-3 text-[10px]">Rename</WfButton><WfButton className="h-7 px-3 text-[10px]">Test</WfButton></div>
              </div>
            ))}
          </WfBox>
          <WfBox className="flex flex-col gap-3 p-5">
            <div className="flex items-center justify-between">
              <span className="text-[14px] font-bold text-[#111111]">Guards · preview</span>
              <WfButton className="h-8 px-4 text-[11px]">+ Add Guard</WfButton>
            </div>
            {GUARDS.map((g) => (
              <div key={g.name} className="flex items-center justify-between border-b border-solid border-[#E5E5E5] py-2 text-[12px] text-[#111111]">
                <span>{g.name} · {g.shift}</span>
                <div className="flex items-center gap-3"><WfBadge strong={g.onDuty}>{g.onDuty ? 'On-Duty' : 'Off-Duty'}</WfBadge><WfButton className="h-7 px-3 text-[10px]">Disable account</WfButton></div>
              </div>
            ))}
          </WfBox>
        </div>
      </div>
    </div>
  );
}
