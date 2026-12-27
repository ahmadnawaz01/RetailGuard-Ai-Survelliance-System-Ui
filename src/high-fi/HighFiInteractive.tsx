import { useEffect, useState } from 'react';
import MorphingGlows from '../components/cyber/MorphingGlows';
import StatusPill from '../components/cyber/StatusPill';
import CyberNavbar, { type NavTarget } from '../components/cyber/CyberNavbar';
import { GUARDS, INCIDENTS, STORE, type Guard, type IncidentStatus } from '../data/mockData';
import { HeroSection, FeatureGrid, BenchmarkTable, CtaSection, SiteFooter } from './landing';
import { HFLiveGridScreen, HFHistoryScreen, HFHeatmapScreen, HFCamerasScreen, AlertModalCard } from './screens-web';
import { GuardHomeContent, GuardHistoryContent, SilentAlertContent } from './screens-mobile';
import { HFStorePcCamerasScreen } from './screens-setup';
import type { DashTab } from './shared';

type Stage = 'web' | 'guard' | 'pc';
type GuardView = 'home' | 'alert' | 'history';

const STAGES: { id: Stage; label: string }[] = [
  { id: 'web', label: 'Web Dashboard' },
  { id: 'guard', label: 'Guard App' },
  { id: 'pc', label: 'Store PC' },
];

function scrollToId(id: string) {
  if (typeof document === 'undefined') return;
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/**
 * Interactive Mode: a live, clickable prototype. All state is local; no network calls.
 * Shared alert statuses sync between the web grid, history, and the guard phone.
 */
export default function HighFiInteractive() {
  const [stage, setStage] = useState<Stage>('web');
  const [tab, setTab] = useState<DashTab>('live');
  const [statuses, setStatuses] = useState<Record<string, IncidentStatus>>({});
  const [openId, setOpenId] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const [seconds, setSeconds] = useState(4);
  const [camTab, setCamTab] = useState<'cameras' | 'guards'>('cameras');
  const [reconnect, setReconnect] = useState<Record<string, boolean>>({});
  const [names, setNames] = useState<Record<string, string>>({});
  const [renaming, setRenaming] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState('');
  const [guards, setGuards] = useState<Guard[]>(GUARDS);
  const [histFilter, setHistFilter] = useState('All');
  const [guardView, setGuardView] = useState<GuardView>('home');
  const [onDuty, setOnDuty] = useState(true);

  // Clip playback (10 s evidence clip). Stops at 10 s.
  useEffect(() => {
    if (!playing) return undefined;
    const id = window.setInterval(() => setSeconds((s) => Math.min(10, s + 1)), 1000);
    return () => window.clearInterval(id);
  }, [playing]);

  useEffect(() => {
    if (seconds >= 10) setPlaying(false);
  }, [seconds]);

  // Escape closes the review modal.
  useEffect(() => {
    if (!openId) return undefined;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenId(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openId]);

  const openedIncident = INCIDENTS.find((i) => i.id === openId) ?? null;
  const pendingId = INCIDENTS[0].id;

  const setStatus = (id: string, status: IncidentStatus) => {
    setStatuses((prev) => ({ ...prev, [id]: status }));
  };

  const closeModal = () => {
    setOpenId(null);
    setPlaying(false);
    setSeconds(4);
  };

  const openAlert = (id: string) => {
    setOpenId(id);
    setPlaying(false);
    setSeconds(4);
  };

  const acknowledge = () => {
    if (!openId) return;
    setStatus(openId, 'Acknowledged');
    closeModal();
  };

  const dismiss = () => {
    if (!openId) return;
    setStatus(openId, 'Dismissed');
    closeModal();
  };

  const handleNavigate = (id: NavTarget) => {
    if (id === 'flow') {
      window.location.hash = '#/flow';
      return;
    }
    scrollToId(id === 'architecture' ? 'features' : id);
  };

  const openPrototype = (next: Stage) => {
    setStage(next);
    scrollToId('prototype');
  };

  const renderDashboard = () => {
    if (tab === 'live') {
      return <HFLiveGridScreen statuses={statuses} onOpenAlert={openAlert} interactive tab={tab} onNavigate={setTab} />;
    }
    if (tab === 'history') {
      return (
        <HFHistoryScreen
          statuses={statuses}
          interactive
          onOpenAlert={openAlert}
          filter={histFilter}
          onFilter={setHistFilter}
          onNavigate={setTab}
        />
      );
    }
    if (tab === 'heatmap') {
      return <HFHeatmapScreen interactive onNavigate={setTab} />;
    }
    return (
      <HFCamerasScreen
        tab={tab === 'guards' ? 'guards' : camTab}
        onTab={setCamTab}
        interactive
        reconnect={reconnect}
        names={names}
        onToggleReconnect={(id) => setReconnect((prev) => ({ ...prev, [id]: !(prev[id] ?? true) }))}
        renaming={renaming}
        renameValue={renameValue}
        onRename={(id) => {
          setRenaming(id);
          setRenameValue(names[id] ?? '');
        }}
        onRenameChange={setRenameValue}
        onSaveRename={() => {
          if (renaming && renameValue.trim().length > 0) {
            setNames((prev) => ({ ...prev, [renaming]: renameValue.trim() }));
          }
          setRenaming(null);
        }}
        guards={guards}
        onToggleDuty={(name) => setGuards((prev) => prev.map((g) => (g.name === name ? { ...g, onDuty: !g.onDuty } : g)))}
        onNavigate={setTab}
      />
    );
  };

  const renderGuard = () => {
    const pendingStatus = statuses[pendingId] ?? INCIDENTS[0].status;
    return (
      <div className="flex flex-col items-center gap-6">
        <div className="glass flex gap-1 rounded-full p-1">
          {(['home', 'alert', 'history'] as const).map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setGuardView(v)}
              className={`cs-meta rounded-full px-5 py-2 text-[9px] transition-colors duration-300 ${guardView === v ? 'bg-white text-[#050505]' : 'text-white/50'}`}
            >
              {v === 'home' ? 'Duty' : v === 'alert' ? 'Alert Detail' : 'History'}
            </button>
          ))}
        </div>
        <div className="relative h-[844px] w-[390px] overflow-hidden rounded-3xl border border-white/10 bg-[#050505]">
          {guardView === 'home' ? (
            <GuardHomeContent
              onDuty={onDuty}
              onToggleDuty={() => setOnDuty((v) => !v)}
              interactive
              statuses={statuses}
              alerts={INCIDENTS.slice(0, 1)}
              onOpenAlert={() => setGuardView('alert')}
            />
          ) : null}
          {guardView === 'alert' ? (
            <SilentAlertContent
              status={pendingStatus}
              playing={playing}
              seconds={seconds}
              onTogglePlay={() => setPlaying((p) => !p)}
              interactive
              onAcknowledge={() => {
                setStatus(pendingId, 'Acknowledged');
                setGuardView('home');
              }}
              onDismiss={() => {
                setStatus(pendingId, 'Dismissed');
                setGuardView('home');
              }}
            />
          ) : null}
          {guardView === 'history' ? (
            <GuardHistoryContent filter={histFilter} onFilter={setHistFilter} statuses={statuses} interactive />
          ) : null}
        </div>
        <StatusPill tone={onDuty ? 'online' : 'neutral'}>{onDuty ? 'On duty · silent haptic active' : 'Off duty · excluded from live alerts'}</StatusPill>
      </div>
    );
  };

  return (
    <div className="relative min-h-screen bg-[#050505] text-[#EBEBEB]">
      <MorphingGlows mode="fixed" />
      <div className="relative z-[1]">
        <CyberNavbar interactive onNavigate={handleNavigate} onRequestPilot={() => scrollToId('pilot')} onOpenDashboard={() => openPrototype('web')} />
        <HeroSection height="screen" interactive onExplore={() => openPrototype('web')} onViewFlow={() => handleNavigate('flow')} />
        <div id="features">
          <FeatureGrid />
        </div>
        <BenchmarkTable />

        <section id="prototype" className="relative bg-[#050505] px-6 py-24">
          <div className="mx-auto flex max-w-7xl flex-col gap-10">
            <div className="flex flex-col gap-4">
              <span className="cs-meta text-[10px] text-white/40">Clickable prototype · local mock data only</span>
              <div className="flex items-end justify-between gap-6">
                <h2 className="cs-display text-6xl leading-none text-[#EBEBEB]">Try the <span className="cs-italic-accent">console</span>.</h2>
                <div className="glass flex gap-1 rounded-full p-1">
                  {STAGES.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setStage(s.id)}
                      className={`cs-meta rounded-full px-5 py-2.5 text-[10px] transition-colors duration-300 ${stage === s.id ? 'bg-white text-[#050505]' : 'text-white/50 hover:text-white'}`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {stage === 'web' ? (
              <div className="relative h-[900px] w-full overflow-hidden rounded-3xl border border-white/10">
                {renderDashboard()}
                {openedIncident ? (
                  <div className="absolute inset-0 z-[30] flex items-center justify-center bg-[#050505]/80 p-6" role="dialog" aria-modal="true" aria-label="Alert detail">
                    <AlertModalCard
                      incident={openedIncident}
                      status={statuses[openedIncident.id] ?? openedIncident.status}
                      playing={playing}
                      seconds={seconds}
                      onTogglePlay={() => setPlaying((p) => !p)}
                      onAcknowledge={acknowledge}
                      onDismiss={dismiss}
                      onClose={closeModal}
                      interactive
                    />
                  </div>
                ) : null}
              </div>
            ) : null}
            {stage === 'guard' ? renderGuard() : null}
            {stage === 'pc' ? (
              <div className="flex flex-col items-center gap-4">
                <div className="relative h-[800px] w-[1280px] max-w-full overflow-hidden rounded-3xl border border-white/10">
                  <HFStorePcCamerasScreen />
                </div>
                <span className="cs-meta text-[9px] text-white/40">Pairing key {STORE.pairingKey} · localhost:8000 · sample data</span>
              </div>
            ) : null}
          </div>
        </section>

        <CtaSection interactive id="pilot" />
        <SiteFooter />
      </div>
    </div>
  );
}
