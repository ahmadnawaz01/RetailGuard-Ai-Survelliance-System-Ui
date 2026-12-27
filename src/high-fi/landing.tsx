import { useState, type FormEvent } from 'react';
import { Activity, CircleCheck, Command, Eye, HardDrive, Vibrate, ArrowRight, Menu } from 'lucide-react';
import MorphingGlows from '../components/cyber/MorphingGlows';
import SpotlightCard from '../components/cyber/SpotlightCard';
import CountUp from '../components/cyber/CountUp';
import Reveal from '../components/cyber/Reveal';
import SimulatedCCTVFrame from '../components/cyber/SimulatedCCTVFrame';
import FaceSnapshotFrame from '../components/cyber/FaceSnapshotFrame';
import StatusPill from '../components/cyber/StatusPill';
import CyberNavbar, { type NavTarget } from '../components/cyber/CyberNavbar';
import { BENCHMARKS, TEAM, ADVISOR } from '../data/mockData';

/* -------------------------------------------------------------- helpers */
/** Splits "<2,000 ms" into prefix/number/suffix for count-up. Non-numeric targets render as-is. */
export function splitNumeric(text: string): { prefix: string; value: number | null; suffix: string } {
  const m = text.match(/[\d,]+/);
  if (!m || m.index === undefined) return { prefix: text, value: null, suffix: '' };
  const value = Number(m[0].replace(/,/g, ''));
  return { prefix: text.slice(0, m.index), value, suffix: text.slice(m.index + m[0].length) };
}

/* -------------------------------------------------------------- Hero */
export function HeroSection({ height = 900, interactive = false, onExplore, onViewFlow }: { height?: number | 'screen'; interactive?: boolean; onExplore?: () => void; onViewFlow?: () => void }) {
  const style = height === 'screen' ? { minHeight: '100vh' } : { height };
  return (
    <section id="top" className="relative overflow-hidden bg-[#050505]" style={style}>
      <MorphingGlows />
      <div className="mx-auto grid h-full max-w-7xl grid-cols-2 items-center gap-12 px-6 pt-24">
        <div className="relative z-[2] flex flex-col gap-8">
          <Reveal>
            <span className="cs-meta inline-flex items-center gap-3 rounded-full border border-white/10 px-4 py-2 text-[10px] text-white/60">
              <span className="dot-ping inline-block h-1.5 w-1.5 rounded-full bg-[#10B981]" aria-hidden="true" />
              HYBRID EDGE + CLOUD · F26CS189
            </span>
          </Reveal>
          <Reveal delayMs={80}>
            <h1 className="cs-display text-6xl leading-[0.9] tracking-tighter text-[#EBEBEB] lg:text-[84px] xl:text-[100px]">
              Calm security that reads <span className="cs-italic-accent">behavior</span>—not faces.
            </h1>
          </Reveal>
          <Reveal delayMs={160}>
            <p className="max-w-xl text-lg font-light leading-relaxed text-white/50">
              RetailGuard turns in-store CCTV into silent, behaviour-only alerts for guards, with event-triggered face snapshots reserved for human review. Built as a final-year project by Group F26CS189.
            </p>
          </Reveal>
          <Reveal delayMs={240}>
            <div className="flex items-center gap-4">
              {interactive ? (
                <button type="button" onClick={onExplore} className="btn-solid pulse-glow flex h-12 items-center gap-2 rounded-full px-7 text-sm font-medium">
                  Explore Dashboard <ArrowRight size={15} aria-hidden="true" />
                </button>
              ) : (
                <span className="btn-solid pulse-glow flex h-12 items-center gap-2 rounded-full px-7 text-sm font-medium">
                  Explore Dashboard <ArrowRight size={15} aria-hidden="true" />
                </span>
              )}
              {interactive ? (
                <button type="button" onClick={onViewFlow} className="btn-ghost flex h-12 items-center rounded-full px-7 text-sm">
                  View Flow
                </button>
              ) : (
                <span className="btn-ghost flex h-12 items-center rounded-full px-7 text-sm">View Flow</span>
              )}
            </div>
          </Reveal>
        </div>
        <div className="relative z-[2] h-[560px]">
          <div className="glass absolute left-0 top-10 w-[520px] p-5" style={{ transform: 'translate3d(-8px, 0, 0)' }}>
            <div className="mb-3 flex items-center justify-between">
              <span className="cs-meta text-[9px] text-white/50">CAM-01 · Aisle 2 — Cosmetics</span>
              <StatusPill tone="online">Online</StatusPill>
            </div>
            <SimulatedCCTVFrame camId="CAM-01" zone="Aisle 2" fps={18} online variant="aisle" score={91} aspect="16 / 10" />
          </div>
          <div className="glass absolute bottom-6 right-0 flex w-[260px] flex-col gap-4 p-5" style={{ transform: 'translate3d(14px, -10px, 0)' }}>
            <div className="flex items-center gap-4">
              <FaceSnapshotFrame width={96} height={112} showFallback={false} caption="HUMAN REVIEW ONLY" />
              <div className="flex flex-col gap-2">
                <span className="cs-display cs-num text-4xl text-[#EBEBEB]">91%</span>
                <StatusPill tone="urgent">Urgent ≥85%</StatusPill>
              </div>
            </div>
            <span className="cs-meta cs-num text-[9px] text-white/50">1,380 ms · delivery</span>
          </div>
          <div className="glass-inner absolute right-16 top-0 flex items-center gap-2 px-4 py-2" style={{ transform: 'translate3d(0, 6px, 0)' }}>
            <Activity size={14} aria-hidden="true" className="text-[#10B981]" />
            <span className="cs-meta cs-num text-[9px] text-white/70">Skeletal · 33 pts</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- Features */
const FEATURES = [
  { icon: Eye, title: 'Behavior Over Biometrics', body: 'Pose and motion patterns (hand-to-pocket, hand-to-bag) drive every score. No identity matching, no biometric matching of any kind.' },
  { icon: Vibrate, title: 'Sub-2s Silent Alerts', body: 'Guards receive silent haptic alerts with a 10-second evidence clip. Target delivery under 2,000 ms.' },
  { icon: HardDrive, title: 'Edge-First Offline Sync', body: 'The Local Store PC keeps events during outages and syncs them later as historical logs only.' },
];

export function FeatureGrid({ static: isStatic = false }: { static?: boolean }) {
  return (
    <section id="features" className="relative bg-[#050505] py-16">
      <div className="mx-auto grid max-w-7xl grid-cols-3 gap-8 px-6">
        {FEATURES.map((f, i) => {
          const Icon = f.icon;
          return (
            <Reveal key={f.title} delayMs={i * 120}>
              <SpotlightCard static={isStatic} className="flex h-full flex-col gap-8 p-10">
                <div className="icon-spin flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 text-[#EBEBEB]">
                  <Icon size={22} aria-hidden="true" />
                </div>
                <h3 className="cs-display text-4xl leading-tight text-[#EBEBEB]">{f.title}</h3>
                <p className="text-sm font-light leading-relaxed text-white/40">{f.body}</p>
              </SpotlightCard>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- Benchmarks */
export function BenchmarkTable({ static: isStatic = false }: { static?: boolean }) {
  const cols = '1.6fr 1fr 1.2fr 0.7fr';
  return (
    <section id="benchmarks" className="relative bg-[#050505] py-16">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="mb-10 flex items-end justify-between">
            <div className="flex flex-col gap-3">
              <span className="cs-meta text-[10px] text-white/40">Benchmarks · targets, not results</span>
              <h2 className="cs-display text-6xl leading-none text-[#EBEBEB]">Targets we <span className="cs-italic-accent">design</span> to.</h2>
            </div>
            <span className="cs-meta max-w-xs text-right text-[9px] text-white/40">TARGET = goal to verify in pilot · DESIGNED = specified in architecture. No completed test results are claimed.</span>
          </div>
        </Reveal>
        <SpotlightCard static={isStatic} className="p-0">
          <div className="grid border-b border-white/5 px-8 py-5" style={{ gridTemplateColumns: cols }}>
            {['Metric / Spec', 'Target Value', 'Module Owner', 'Status'].map((h) => (
              <span key={h} className="cs-meta text-[10px] text-white/40">{h}</span>
            ))}
          </div>
          {BENCHMARKS.map((row, idx) => {
            const parts = splitNumeric(row.target);
            return (
              <div key={row.metric} className="hairline-row grid items-center px-8 py-5" style={{ gridTemplateColumns: cols }}>
                <span className="text-sm text-[#EBEBEB]/80">{row.metric}</span>
                <span className="cs-num text-base text-[#10B981]">
                  {parts.value === null ? (
                    row.target
                  ) : (
                    <>
                      {parts.prefix}
                      <CountUp to={parts.value} duration={1200 + idx * 60} />
                      {parts.suffix}
                    </>
                  )}
                </span>
                <span className="text-sm text-white/50">{row.owner}</span>
                <span className="flex items-center gap-3">
                  <span className="dot-ping inline-flex h-6 w-6 items-center justify-center rounded-full">
                    <CircleCheck size={16} className="text-[#10B981]" aria-hidden="true" />
                  </span>
                  <span className="cs-meta text-[9px] text-white/50">{row.status}</span>
                </span>
              </div>
            );
          })}
        </SpotlightCard>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- Flow teaser + CTA */
export function CtaSection({ interactive = false, id = 'pilot' }: { interactive?: boolean; id?: string }) {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!interactive) return;
    if (email.trim().length > 0) setSent(true);
  };
  return (
    <section id={id} className="relative overflow-hidden bg-[#050505] py-20">
      <MorphingGlows />
      <div className="relative z-[2] mx-auto flex max-w-5xl flex-col items-center gap-10 px-6 text-center">
        <span className="cs-meta text-[10px] text-white/40">Pilot · Johar Town · RG-01</span>
        <h2 className="cs-display text-6xl leading-[0.95] lg:text-[84px]">
          <span className="gradient-text">Proactive vigilance, quietly engineered.</span>
        </h2>
        <p className="max-w-xl text-base font-light text-white/50">Join the store pilot. We provision a pairing key and walk your team through the Local Store PC setup.</p>
        {interactive ? (
          <form onSubmit={submit} className="flex w-full max-w-xl items-center gap-3 rounded-full border border-white/10 bg-white/[0.02] p-2">
            <label className="sr-only" htmlFor="pilot-email">Work email</label>
            <input
              id="pilot-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@store.pk"
              className="h-12 flex-1 bg-transparent px-5 text-sm text-[#EBEBEB] outline-none placeholder:text-white/30"
            />
            <button type="submit" className="btn-solid pulse-glow flex h-12 items-center rounded-full px-7 text-sm font-medium">
              Join Store Pilot
            </button>
          </form>
        ) : (
          <div className="flex w-full max-w-xl items-center gap-3 rounded-full border border-white/10 bg-white/[0.02] p-2">
            <span className="h-12 flex-1 px-5 text-left text-sm leading-[48px] text-white/30">you@store.pk</span>
            <span className="btn-solid pulse-glow flex h-12 items-center rounded-full px-7 text-sm font-medium">Join Store Pilot</span>
          </div>
        )}
        {sent ? (
          <StatusPill tone="online">Interest recorded locally · demo only, no data sent</StatusPill>
        ) : null}
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- Footer */
export function SiteFooter() {
  return (
    <footer className="border-t border-white/5 bg-[#050505] px-6 py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6">
        <div className="flex items-center justify-between">
          <span className="cs-display text-2xl text-[#EBEBEB]">RetailGuard</span>
          <span className="cs-meta text-[9px] text-white/40">Behavior-Only Privacy</span>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-white/40">
          <span>RetailGuard · Group F26CS189 · UCP BSCS FYP · Behavior-Only Privacy</span>
          <span className="cs-meta text-[9px] text-white/40">{ADVISOR}</span>
        </div>
        <div className="grid grid-cols-3 gap-6 text-sm text-white/40">
          {TEAM.map((t) => (
            <div key={t.name} className="flex flex-col gap-1">
              <span className="text-[#EBEBEB]/80">{t.name}</span>
              <span className="cs-meta text-[9px]">{t.role}</span>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}

/* -------------------------------------------------------------- Full desktop landing (used by gallery + interactive) */
export function LandingDesktopBody({ interactive = false, onNavigate, onRequestPilot, onOpenDashboard, heroHeight = 820 }: {
  interactive?: boolean;
  onNavigate?: (id: NavTarget) => void;
  onRequestPilot?: () => void;
  onOpenDashboard?: () => void;
  heroHeight?: number | 'screen';
}) {
  const scrollTo = (id: string) => {
    if (typeof document === 'undefined') return;
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  const navigate = (id: NavTarget) => {
    if (id === 'flow') {
      window.location.hash = '#/flow';
      return;
    }
    if (onNavigate) {
      onNavigate(id);
      return;
    }
    scrollTo(id === 'architecture' ? 'features' : id);
  };
  return (
    <div className="relative flex w-full flex-col bg-[#050505]">
      <CyberNavbar interactive={interactive} width={interactive ? undefined : 1440} onNavigate={navigate} onRequestPilot={onRequestPilot ?? (() => scrollTo('pilot'))} onOpenDashboard={onOpenDashboard} />
      <HeroSection height={heroHeight} interactive={interactive} onExplore={onOpenDashboard} onViewFlow={() => navigate('flow')} />
      <FeatureGrid static={!interactive} />
      <BenchmarkTable static={!interactive} />
      <CtaSection interactive={interactive} />
      <SiteFooter />
    </div>
  );
}

/* -------------------------------------------------------------- Mobile landing (HF-00B) */
export function LandingMobileBody() {
  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden bg-[#050505]">
      <MorphingGlows />
      <div className="relative z-[2] flex items-center justify-between px-5 pb-4 pt-6">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-2xl bg-white text-[#050505]"><Command size={15} aria-hidden="true" /></div>
          <span className="cs-display text-xl text-[#EBEBEB]">RetailGuard</span>
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#EBEBEB]"><Menu size={16} aria-hidden="true" /></div>
      </div>
      <div className="relative z-[2] flex flex-col gap-6 px-5 pt-6">
        <span className="cs-meta inline-flex w-fit items-center gap-2 rounded-full border border-white/10 px-3 py-1.5 text-[8px] text-white/60">
          <span className="dot-ping inline-block h-1.5 w-1.5 rounded-full bg-[#10B981]" aria-hidden="true" />HYBRID EDGE + CLOUD · F26CS189
        </span>
        <h1 className="cs-display text-[56px] leading-[0.92] tracking-tighter text-[#EBEBEB]">Calm security that reads <span className="cs-italic-accent">behavior</span>—not faces.</h1>
        <p className="text-sm font-light leading-relaxed text-white/50">Silent, behaviour-only alerts for store guards with human-reviewed face snapshots.</p>
        <div className="flex flex-col gap-3">
          <span className="btn-solid pulse-glow flex h-12 items-center justify-center rounded-full text-sm font-medium">Explore Dashboard</span>
          <span className="btn-ghost flex h-12 items-center justify-center rounded-full text-sm">View Flow</span>
        </div>
      </div>
      <div className="relative z-[2] mt-8 flex flex-col gap-4 px-5">
        {FEATURES.map((f) => {
          const Icon = f.icon;
          return (
            <SpotlightCard static key={f.title} className="flex flex-col gap-4 p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10"><Icon size={18} aria-hidden="true" /></div>
              <h3 className="cs-display text-2xl text-[#EBEBEB]">{f.title}</h3>
              <p className="text-sm font-light text-white/40">{f.body}</p>
            </SpotlightCard>
          );
        })}
      </div>
      <div className="relative z-[2] mt-6 px-5">
        <SpotlightCard static className="flex flex-col gap-4 p-6">
          <span className="cs-meta text-[9px] text-white/40">Benchmark targets</span>
          {BENCHMARKS.slice(0, 3).map((b) => (
            <div key={b.metric} className="hairline-row flex items-center justify-between py-3">
              <span className="text-xs text-white/60">{b.metric}</span>
              <span className="cs-num text-sm text-[#10B981]">{b.target}</span>
            </div>
          ))}
        </SpotlightCard>
      </div>
      <div className="relative z-[2] mt-8 flex flex-col items-center gap-4 px-5 pb-8">
        <span className="cs-display text-center text-3xl leading-tight text-[#EBEBEB]">Proactive vigilance, <span className="gradient-text">quietly engineered.</span></span>
        <span className="btn-solid flex h-12 w-full items-center justify-center gap-2 rounded-full text-sm font-medium">Join Store Pilot <ArrowRight size={14} aria-hidden="true" /></span>
        <span className="cs-meta text-[8px] text-white/40">RetailGuard · Group F26CS189 · UCP BSCS FYP</span>
      </div>
    </div>
  );
}
