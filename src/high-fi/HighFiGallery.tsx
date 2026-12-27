import type { ReactNode } from 'react';
import ArtboardFrame from '../components/cyber/ArtboardFrame';
import { LandingDesktopBody, LandingMobileBody } from './landing';
import { HFLoginScreen, HFLiveGridScreen, HFAlertModalScreen, HFHistoryScreen, HFHeatmapScreen, HFCamerasScreen } from './screens-web';
import { HFGuardLoginScreen, HFGuardHomeScreen, HFSilentAlertScreen, HFGuardHistoryScreen } from './screens-mobile';
import { HFStorePcLoginScreen, HFStorePcCamerasScreen } from './screens-setup';
import { TokenSheet } from './tokens';

function GalleryRow({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-2">
      <div className="mb-2 flex items-center gap-4">
        <span className="cs-meta text-[11px] text-white/70">{title}</span>
        <span className="h-px flex-1 bg-white/10" aria-hidden="true" />
      </div>
      <div className="overflow-x-auto pb-8">
        <div className="gallery-row" style={{ paddingBottom: 0 }}>
          {children}
        </div>
      </div>
    </section>
  );
}

/**
 * Artboard Gallery (Figma Export): HF-00 plus all 14 fixed-size screens in labelled rows.
 * Every frame is shrink-0 with exact pixel size and settles its animations immediately.
 */
export default function HighFiGallery() {
  return (
    <div className="flex flex-col gap-[120px] bg-[#050505] px-10 pb-40 pt-28">
      <div className="flex flex-col gap-3">
        <span className="cs-meta text-[10px] text-[#10B981]">RetailGuard · F26CS189 · HIGH-FI GALLERY</span>
        <h1 className="cs-display text-7xl leading-none text-[#EBEBEB]">Cyber <span className="cs-italic-accent">Serif</span> artboards</h1>
        <p className="max-w-2xl text-sm font-light text-white/50">Fifteen fixed-size frames. Each frame is exported at its exact pixel size; counts and reveals rest at their final values.</p>
      </div>

      <GalleryRow title="ROW 0 · TOKEN & COMPONENT SHEET">
        <ArtboardFrame frameName="HF-00 · Cyber Serif Token & Component Sheet" id="HF-00" role="Design System" width={1440} height={960}>
          <TokenSheet />
        </ArtboardFrame>
      </GalleryRow>

      <GalleryRow title="ROW 1 · PUBLIC EDITORIAL LANDING PAGE">
        <ArtboardFrame frameName="HF-00A · Cyber Serif Landing Page — Desktop" id="HF-00A" role="Public Landing · Desktop" width={1440} height={2900}>
          <LandingDesktopBody heroHeight={820} />
        </ArtboardFrame>
        <ArtboardFrame frameName="HF-00B · Cyber Serif Landing Page — Mobile" id="HF-00B" role="Public Landing · Mobile" width={390} height={1850}>
          <LandingMobileBody />
        </ArtboardFrame>
      </GalleryRow>

      <GalleryRow title="ROW 2 · WEB MANAGEMENT DASHBOARD (ADMIN & MANAGER)">
        <ArtboardFrame frameName="HF-01 · Web Login" id="HF-01" role="Web Login" width={1440} height={900}>
          <HFLoginScreen />
        </ArtboardFrame>
        <ArtboardFrame frameName="HF-02 · Live Monitoring Grid" id="HF-02" role="Live Grid" width={1440} height={900}>
          <HFLiveGridScreen />
        </ArtboardFrame>
        <ArtboardFrame frameName="HF-03 · Alert Detail / Review Modal" id="HF-03" role="Review Modal" width={1440} height={900}>
          <HFAlertModalScreen />
        </ArtboardFrame>
        <ArtboardFrame frameName="HF-04 · Incident History & Filters" id="HF-04" role="History" width={1440} height={900}>
          <HFHistoryScreen />
        </ArtboardFrame>
        <ArtboardFrame frameName="HF-05 · Risk Heatmap" id="HF-05" role="Heatmap" width={1440} height={900}>
          <HFHeatmapScreen />
        </ArtboardFrame>
        <ArtboardFrame frameName="HF-06 · Camera & Guard Management" id="HF-06" role="Cameras & Guards" width={1440} height={900}>
          <HFCamerasScreen />
        </ArtboardFrame>
      </GalleryRow>

      <GalleryRow title="ROW 3 · GUARD MOBILE APP (SECURITY GUARD)">
        <ArtboardFrame frameName="HF-07 · Mobile Login" id="HF-07" role="Guard Login" width={390} height={844}>
          <HFGuardLoginScreen />
        </ArtboardFrame>
        <ArtboardFrame frameName="HF-08 · Guard Home / Duty Screen" id="HF-08" role="Duty Screen" width={390} height={844}>
          <HFGuardHomeScreen />
        </ArtboardFrame>
        <ArtboardFrame frameName="HF-09 · Silent Haptic Alert Detail" id="HF-09" role="Alert Detail" width={390} height={844}>
          <HFSilentAlertScreen />
        </ArtboardFrame>
        <ArtboardFrame frameName="HF-10 · Guard Alert History" id="HF-10" role="Shift History" width={390} height={844}>
          <HFGuardHistoryScreen />
        </ArtboardFrame>
      </GalleryRow>

      <GalleryRow title="ROW 4 · LOCAL STORE PC SETUP APP (LOCALHOST:8000)">
        <ArtboardFrame frameName="HF-11 · Store PC Login & Link Store ID" id="HF-11" role="Store PC Pairing" width={1280} height={800}>
          <HFStorePcLoginScreen />
        </ArtboardFrame>
        <ArtboardFrame frameName="HF-12 · Local Cameras & Offline Sync Queue" id="HF-12" role="Cameras & Sync Queue" width={1280} height={800}>
          <HFStorePcCamerasScreen />
        </ArtboardFrame>
      </GalleryRow>
    </div>
  );
}
