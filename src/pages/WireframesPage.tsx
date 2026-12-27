import type { ReactNode } from 'react';
import ArtboardFrame from '../components/cyber/ArtboardFrame';
import { WfLandingDesktop, WfLandingMobile, WfWebLogin, WfLiveGrid, WfAlertModal, WfHistory, WfHeatmap, WfCamerasGuards } from '../wireframes/web-artboards';
import { WfMobileLogin, WfGuardHome, WfSilentAlert, WfGuardHistory, WfStorePcLogin, WfStorePcCameras } from '../wireframes/device-artboards';

const LABEL_DARK = 'text-[#111111]';
const LABEL_MID = 'text-[#444444]';

function WfRow({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-6">
      <div className="flex items-center gap-4 border-b-[1.5px] border-solid border-[#111111] pb-3">
        <span className="text-[14px] font-bold text-[#111111]">{title}</span>
      </div>
      <div className="gallery-row" style={{ gap: 80 }}>
        {children}
      </div>
    </section>
  );
}

/**
 * /#/wireframes — pure grayscale low-fidelity wireframes.
 * All 14 artboards are rendered at once in four labelled rows for Figma import.
 */
export default function WireframesPage() {
  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#111111]" style={{ fontFamily: 'system-ui, -apple-system, "Segoe UI", sans-serif' }}>
      <div className="flex flex-col gap-[120px] overflow-x-auto px-12 pb-32 pt-16">
        <header className="flex flex-col gap-2">
          <span className="text-[12px] font-bold text-[#444444]">RetailGuard · Group F26CS189 · Low-fidelity wireframes</span>
          <span className="text-[32px] font-bold text-[#111111]">Wireframes · 14 artboards</span>
          <span className="text-[13px] text-[#444444]">Grayscale only · crossed boxes mark CCTV feeds, face snapshots, video players and heatmaps.</span>
        </header>

        <WfRow title="Row 1 — Public Landing Page">
          <ArtboardFrame frameName="W-00A · Landing Page — Desktop" id="W-00A" role="Landing Page · Desktop" width={1440} height={2400} background="#FFFFFF" labelClass={LABEL_DARK} subLabelClass={LABEL_MID}>
            <WfLandingDesktop />
          </ArtboardFrame>
          <ArtboardFrame frameName="W-00B · Landing Page — Mobile" id="W-00B" role="Landing Page · Mobile" width={390} height={1500} background="#FFFFFF" labelClass={LABEL_DARK} subLabelClass={LABEL_MID}>
            <WfLandingMobile />
          </ArtboardFrame>
        </WfRow>

        <WfRow title="Row 2 — Web Management Dashboard (Admin & Manager)">
          <ArtboardFrame frameName="W-01 · Web Login" id="W-01" role="Web Login" width={1440} height={900} background="#FFFFFF" labelClass={LABEL_DARK} subLabelClass={LABEL_MID}>
            <WfWebLogin />
          </ArtboardFrame>
          <ArtboardFrame frameName="W-02 · Live Monitoring Grid" id="W-02" role="Live Monitoring Grid" width={1440} height={900} background="#FFFFFF" labelClass={LABEL_DARK} subLabelClass={LABEL_MID}>
            <WfLiveGrid />
          </ArtboardFrame>
          <ArtboardFrame frameName="W-03 · Alert Detail / Review Modal" id="W-03" role="Alert Detail · Review Modal" width={1440} height={900} background="#FFFFFF" labelClass={LABEL_DARK} subLabelClass={LABEL_MID}>
            <WfAlertModal />
          </ArtboardFrame>
          <ArtboardFrame frameName="W-04 · Incident History & Filters" id="W-04" role="Incident History & Filters" width={1440} height={900} background="#FFFFFF" labelClass={LABEL_DARK} subLabelClass={LABEL_MID}>
            <WfHistory />
          </ArtboardFrame>
          <ArtboardFrame frameName="W-05 · Risk Heatmap" id="W-05" role="Risk Heatmap" width={1440} height={900} background="#FFFFFF" labelClass={LABEL_DARK} subLabelClass={LABEL_MID}>
            <WfHeatmap />
          </ArtboardFrame>
          <ArtboardFrame frameName="W-06 · Camera & Guard Management" id="W-06" role="Camera & Guard Management" width={1440} height={900} background="#FFFFFF" labelClass={LABEL_DARK} subLabelClass={LABEL_MID}>
            <WfCamerasGuards />
          </ArtboardFrame>
        </WfRow>

        <WfRow title="Row 3 — Guard Mobile App (Security Guard)">
          <ArtboardFrame frameName="W-07 · Mobile Login" id="W-07" role="Mobile Login" width={390} height={844} background="#FFFFFF" labelClass={LABEL_DARK} subLabelClass={LABEL_MID}>
            <WfMobileLogin />
          </ArtboardFrame>
          <ArtboardFrame frameName="W-08 · Guard Home / Duty Screen" id="W-08" role="Guard Home · Duty" width={390} height={844} background="#FFFFFF" labelClass={LABEL_DARK} subLabelClass={LABEL_MID}>
            <WfGuardHome />
          </ArtboardFrame>
          <ArtboardFrame frameName="W-09 · Silent Haptic Alert Detail" id="W-09" role="Silent Haptic Alert Detail" width={390} height={844} background="#FFFFFF" labelClass={LABEL_DARK} subLabelClass={LABEL_MID}>
            <WfSilentAlert />
          </ArtboardFrame>
          <ArtboardFrame frameName="W-10 · Guard Alert History" id="W-10" role="Guard Alert History" width={390} height={844} background="#FFFFFF" labelClass={LABEL_DARK} subLabelClass={LABEL_MID}>
            <WfGuardHistory />
          </ArtboardFrame>
        </WfRow>

        <WfRow title="Row 4 — Local Store PC Setup App (localhost:8000)">
          <ArtboardFrame frameName="W-11 · Store PC Login & Link Store ID" id="W-11" role="Store PC Login · Link Store ID" width={1280} height={800} background="#FFFFFF" labelClass={LABEL_DARK} subLabelClass={LABEL_MID}>
            <WfStorePcLogin />
          </ArtboardFrame>
          <ArtboardFrame frameName="W-12 · Local Cameras & Offline Sync Queue" id="W-12" role="Local Cameras & Offline Sync Queue" width={1280} height={800} background="#FFFFFF" labelClass={LABEL_DARK} subLabelClass={LABEL_MID}>
            <WfStorePcCameras />
          </ArtboardFrame>
        </WfRow>
      </div>
    </div>
  );
}
