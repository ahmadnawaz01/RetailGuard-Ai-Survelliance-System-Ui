import { useState } from 'react';
import { HashRouter, Navigate, NavLink, Route, Routes } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import WireframesPage from './pages/WireframesPage';
import FlowPage from './pages/FlowPage';
import HighFiPage from './pages/HighFiPage';

const ROUTES = [
  { to: '/wireframes', label: 'Wireframes · 14 artboards' },
  { to: '/flow', label: 'Use & Navigation Flow' },
  { to: '/high-fi', label: 'High-Fi · Cyber Serif' },
] as const;

function RouteSwitcher({ hidden, onToggle }: { hidden: boolean; onToggle: () => void }) {
  if (hidden) {
    return (
      <button
        type="button"
        data-figma-hide="true"
        onClick={onToggle}
        className="fixed bottom-4 right-4 z-[200] flex items-center gap-2 rounded-full border border-neutral-400 bg-white px-3 py-1.5 text-xs font-medium text-neutral-900 shadow-none"
        style={{ fontFamily: 'system-ui, sans-serif' }}
      >
        <Eye size={14} aria-hidden="true" />
        Show route switcher
      </button>
    );
  }
  return (
    <nav
      data-figma-hide="true"
      aria-label="Route switcher"
      className="fixed inset-x-0 top-0 z-[200] flex h-12 items-center justify-between border-b border-white/10 bg-black/80 px-6 backdrop-blur-md"
    >
      <span className="cs-meta text-white/50">RetailGuard · F26CS189</span>
      <div className="flex items-center gap-2">
        {ROUTES.map((r) => (
          <NavLink
            key={r.to}
            to={r.to}
            className={({ isActive }) =>
              `rounded-full border px-4 py-1.5 text-xs transition-colors duration-300 ${
                isActive
                  ? 'border-emerald-500/60 text-white'
                  : 'border-white/10 text-white/50 hover:text-white'
              }`
            }
            style={{ fontFamily: 'Inter, system-ui, sans-serif', transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
          >
            {r.label}
          </NavLink>
        ))}
        <button
          type="button"
          onClick={onToggle}
          className="ml-2 flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 text-xs text-white/50 transition-colors duration-300 hover:text-white"
          style={{ fontFamily: 'Inter, system-ui, sans-serif' }}
        >
          <EyeOff size={14} aria-hidden="true" />
          Hide bar
        </button>
      </div>
    </nav>
  );
}

export default function App() {
  const [barHidden, setBarHidden] = useState(false);

  return (
    <HashRouter>
      <RouteSwitcher hidden={barHidden} onToggle={() => setBarHidden((v) => !v)} />
      <div style={{ paddingTop: barHidden ? 0 : 48 }}>
        <Routes>
          <Route path="/" element={<Navigate to="/high-fi" replace />} />
          <Route path="/wireframes" element={<WireframesPage />} />
          <Route path="/flow" element={<FlowPage />} />
          <Route path="/high-fi" element={<HighFiPage />} />
          <Route path="*" element={<Navigate to="/high-fi" replace />} />
        </Routes>
      </div>
    </HashRouter>
  );
}
