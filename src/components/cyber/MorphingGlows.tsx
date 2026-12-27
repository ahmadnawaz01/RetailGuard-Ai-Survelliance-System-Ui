interface MorphingGlowsProps {
  /** fixed = full-viewport ambient glow (Interactive Mode); absolute = clipped inside a parent with overflow hidden. */
  mode?: 'fixed' | 'absolute';
}

/** Two morphing emerald glows. Always pointer-events none and z-0. */
export default function MorphingGlows({ mode = 'absolute' }: MorphingGlowsProps) {
  const positioning = mode === 'fixed' ? 'fixed' : 'absolute';
  return (
    <div aria-hidden="true" className="pointer-events-none" style={{ position: positioning, inset: 0, zIndex: 0, overflow: 'hidden' }}>
      <div className="morph-blob" style={{ top: '-120px', left: '-100px' }} />
      <div className="morph-blob" style={{ bottom: '-160px', right: '-120px', animationDelay: '-4s', background: 'rgba(16, 185, 129, 0.07)' }} />
    </div>
  );
}
