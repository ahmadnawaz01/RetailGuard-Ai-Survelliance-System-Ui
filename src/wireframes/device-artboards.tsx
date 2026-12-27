import { WfBox, WfX, WfLine, WfButton, WfInput, WfNote, WfBadge, WfTabBar, WfSidebar, WfTopBar } from './primitives';
import { CAMERAS, INCIDENTS } from '../data/mockData';

/* ---------------------------------------------------------- W-07 Mobile Login */
export function WfMobileLogin() {
  return (
    <div className="flex h-full w-full flex-col justify-center gap-6 bg-[#FFFFFF] px-6">
      <div className="flex flex-col items-center gap-3">
        <WfBox className="flex h-20 w-20 items-center justify-center text-[11px] font-bold">EMBLEM</WfBox>
        <span className="text-[22px] font-bold text-[#111111]">Guard Sign In</span>
        <WfNote>Security Guard · RetailGuard</WfNote>
      </div>
      <WfInput label="Email" value="bilal.raza@lahoremart.pk" />
      <WfInput label="Password" value="••••••••••" />
      <WfButton primary className="min-h-[48px] text-[15px]">Sign In</WfButton>
      <WfNote className="text-center">JWT session · behavior-only privacy</WfNote>
    </div>
  );
}

/* ---------------------------------------------------------- W-08 Guard Home */
export function WfGuardHome() {
  return (
    <div className="relative flex h-full w-full flex-col gap-5 bg-[#FFFFFF] px-5 pb-24 pt-10">
      <div className="flex flex-col gap-1">
        <span className="text-[13px] text-[#444444]">Greeting</span>
        <span className="text-[24px] font-bold text-[#111111]">Good evening, Bilal</span>
      </div>
      <WfBox className="flex h-[150px] flex-col items-center justify-center gap-2 border-[3px]">
        <span className="text-[30px] font-bold text-[#111111]">ON DUTY</span>
        <WfNote>LARGE toggle · tap to switch OFF DUTY</WfNote>
        <WfBadge strong>Silent haptic active</WfBadge>
      </WfBox>
      <div className="flex items-center justify-between">
        <span className="text-[14px] font-bold text-[#111111]">Active alerts</span>
        <WfBadge>2 open</WfBadge>
      </div>
      {INCIDENTS.slice(0, 2).map((inc) => (
        <WfBox key={inc.id} className="flex items-center gap-4 p-4">
          <WfX label="" className="h-16 w-14 shrink-0" />
          <div className="flex flex-col gap-1 text-[#111111]">
            <span className="text-[14px] font-bold">{inc.zone}</span>
            <span className="text-[12px]">Score {inc.score}% · {inc.time}</span>
            <WfBadge>{inc.status}</WfBadge>
          </div>
        </WfBox>
      ))}
      <WfTabBar active="Duty" />
    </div>
  );
}

/* ---------------------------------------------------------- W-09 Silent Haptic Alert Detail */
export function WfSilentAlert() {
  return (
    <div className="relative flex h-full w-full flex-col gap-4 bg-[#FFFFFF] px-5 pb-[120px] pt-6">
      <WfBox className="flex items-center justify-center gap-2 bg-[#E5E5E5] py-2 text-[12px] font-bold text-[#111111]">Silent Vibration Only · Sound Off</WfBox>
      <div className="flex items-start justify-between">
        <div className="flex flex-col">
          <span className="text-[22px] font-bold text-[#111111]">{INCIDENTS[0].zone}</span>
          <span className="text-[12px] text-[#111111]">Timestamp {INCIDENTS[0].time} PKT</span>
        </div>
        <span className="text-[28px] font-bold text-[#111111]">{INCIDENTS[0].score}%</span>
      </div>
      <WfX label="EVENT-TRIGGERED FACE SNAPSHOT · HUMAN REVIEW ONLY" className="h-[200px] w-full" />
      <WfNote>Upper-body crop fallback if face is occluded</WfNote>
      <WfX label="10 s evidence clip player" className="h-[140px] w-full" />
      <div className="flex items-center gap-3">
        <WfBox className="h-8 w-8 shrink-0 text-center text-[12px] leading-[28px]">▶</WfBox>
        <WfBox className="h-3 flex-1"><div className="h-full w-[40%] bg-[#111111]" /></WfBox>
      </div>
      <WfBox className="px-3 py-2 text-[12px] text-[#111111]">Restricted link expires in 14:32</WfBox>
      <div className="absolute bottom-0 left-0 right-0 flex gap-3 border-t-[1.5px] border-solid border-[#111111] bg-[#FFFFFF] p-5">
        <WfButton className="h-14 flex-1 text-[14px]">DISMISS</WfButton>
        <WfButton primary className="h-14 flex-1 text-[14px]">ACKNOWLEDGE</WfButton>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------- W-10 Guard Alert History */
export function WfGuardHistory() {
  return (
    <div className="relative flex h-full w-full flex-col gap-4 bg-[#FFFFFF] px-5 pb-[100px] pt-8">
      <span className="text-[20px] font-bold text-[#111111]">Shift history</span>
      <WfNote>Resolved and dismissed alerts · this shift</WfNote>
      {INCIDENTS.slice(1, 6).map((r) => (
        <div key={r.id} className="flex items-center justify-between border-b-[1.5px] border-solid border-[#111111] py-3">
          <div className="flex flex-col text-[#111111]">
            <span className="text-[13px] font-bold">{r.zone}</span>
            <span className="text-[11px] text-[#444444]">{r.time} PKT · {r.id}</span>
          </div>
          <div className="flex flex-col items-end gap-1"><span className="text-[12px] text-[#111111]">{r.score}%</span><WfBadge>{r.status}</WfBadge></div>
        </div>
      ))}
      <WfTabBar active="History" />
    </div>
  );
}

/* ---------------------------------------------------------- W-11 Store PC Login */
export function WfStorePcLogin() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-[#FFFFFF]">
      <WfBox className="flex w-[1000px] overflow-hidden">
        <div className="flex w-1/2 flex-col justify-center gap-4 border-r-[1.5px] border-solid border-[#111111] bg-[#F4F4F4] p-12">
          <span className="text-[13px] font-bold text-[#111111]">Local Store PC · localhost:8000</span>
          <span className="text-[22px] font-bold text-[#111111]">Setup &amp; link store ID</span>
          <WfNote>Split setup card · left: setup summary</WfNote>
          <WfLine h={8} /><WfLine h={8} w="80%" /><WfLine h={8} w="60%" />
          <WfNote>Pairing key format: STORE-ID-LOCATION</WfNote>
        </div>
        <div className="flex w-1/2 flex-col justify-center gap-5 p-12">
          <WfInput label="Email" value="store.pc@lahoremart.pk" />
          <WfInput label="Password" value="••••••••••••" />
          <WfInput label="Pairing Key" value="RG-01-JOHAR" />
          <WfButton primary className="h-12 text-[14px]">Connect Local Engine</WfButton>
        </div>
      </WfBox>
    </div>
  );
}

/* ---------------------------------------------------------- W-12 Local Cameras & Offline Sync Queue */
export function WfStorePcCameras() {
  return (
    <div className="flex h-full w-full bg-[#FFFFFF]">
      <WfSidebar active="Cameras" />
      <div className="flex min-w-0 flex-1 flex-col">
        <WfTopBar title="Local Cameras & Offline Sync Queue" />
        <div className="flex flex-col gap-5 p-6">
          <div className="grid grid-cols-3 gap-4">
            <WfBox className="flex flex-col gap-2 p-4"><span className="text-[11px] text-[#444444]">AI Engine</span><span className="text-[18px] font-bold text-[#111111]">18 FPS</span><WfNote>YOLOv8 + ByteTrack + MediaPipe Pose + YuNet</WfNote></WfBox>
            <WfBox className="flex flex-col gap-2 p-4"><span className="text-[11px] text-[#444444]">Retention</span><span className="text-[18px] font-bold text-[#111111]">7 Days</span><WfNote>Local clips on Store PC</WfNote></WfBox>
            <WfBox className="flex flex-col gap-2 p-4"><span className="text-[11px] text-[#444444]">Pairing</span><span className="text-[18px] font-bold text-[#111111]">RG-01-JOHAR</span><WfNote>Linked store ID</WfNote></WfBox>
          </div>
          <WfBox className="flex flex-col">
            <div className="grid grid-cols-[110px_1.4fr_1.8fr_170px_140px_160px] border-b-[1.5px] border-solid border-[#111111] bg-[#F4F4F4] px-4 py-3 text-[11px] font-bold text-[#111111]">
              <span>Camera</span><span>Zone (rename)</span><span>RTSP URL (masked)</span><span>Status</span><span>Actions</span><span>Test</span>
            </div>
            {CAMERAS.map((c) => (
              <div key={c.id} className="grid grid-cols-[110px_1.4fr_1.8fr_170px_140px_160px] items-center border-b border-solid border-[#E5E5E5] px-4 py-3 text-[11px] text-[#111111]">
                <span>{c.id}</span><span className="border-[1.5px] border-solid border-[#111111] px-2 py-1">{c.zone}</span><span>{c.rtspMasked}</span>
                <WfBadge strong={c.status === 'Online'}>{c.status}</WfBadge><WfButton className="h-7 text-[10px]">Rename</WfButton><WfButton className="h-7 text-[10px]">Test Stream</WfButton>
              </div>
            ))}
          </WfBox>
          <div className="grid grid-cols-2 gap-5">
            <WfBox className="flex flex-col gap-3 p-5">
              <span className="text-[14px] font-bold text-[#111111]">Online · Synced</span>
              <WfBadge strong>0 pending — Synced</WfBadge>
              <WfNote>Cloud link healthy · events pushed as they occur</WfNote>
            </WfBox>
            <WfBox className="flex flex-col gap-3 p-5" dashed>
              <span className="text-[14px] font-bold text-[#111111]">Offline Mode</span>
              <WfBadge>3 alerts queued locally</WfBadge>
              <WfNote>Queue syncs later as historical log only · no old vibration spam · batch limit 25</WfNote>
            </WfBox>
          </div>
        </div>
      </div>
    </div>
  );
}
