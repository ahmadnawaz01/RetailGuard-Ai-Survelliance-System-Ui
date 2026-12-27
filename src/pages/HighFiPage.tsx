import { useState } from 'react';
import HighFiGallery from '../high-fi/HighFiGallery';
import HighFiInteractive from '../high-fi/HighFiInteractive';

type Mode = 'gallery' | 'interactive';

/** /#/high-fi — Cyber Serif showcase with Artboard Gallery (Figma export) and Interactive Mode. */
export default function HighFiPage() {
  const [mode, setMode] = useState<Mode>('gallery');
  return (
    <div className="min-h-screen bg-[#050505]">
      <div
        data-figma-hide="true"
        className="fixed bottom-6 left-1/2 z-[150] flex -translate-x-1/2 items-center gap-1 rounded-full border border-white/10 bg-black/80 p-1 backdrop-blur-md"
        role="group"
        aria-label="High-fi display mode"
      >
        {(
          [
            { id: 'gallery', label: 'Artboard Gallery (Figma Export)' },
            { id: 'interactive', label: 'Interactive Mode' },
          ] as const
        ).map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMode(m.id)}
            aria-pressed={mode === m.id}
            className={`cs-meta rounded-full px-4 py-2 text-[9px] transition-colors duration-300 ${mode === m.id ? 'bg-white text-[#050505]' : 'text-white/60 hover:text-white'}`}
            style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
          >
            {m.label}
          </button>
        ))}
      </div>
      {mode === 'gallery' ? <HighFiGallery /> : <HighFiInteractive />}
    </div>
  );
}
