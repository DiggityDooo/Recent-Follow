/**
 * Pure-CSS animated gradient-mesh used both as ambient decoration and as the
 * graceful fallback when the Spline 3D scene can't load.
 */
export function AuroraBackground({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${compact ? '' : 'rounded-3xl'}`}>
      <div className="absolute -left-10 top-0 h-72 w-72 rounded-full bg-brand-500/40 blur-3xl animate-drift" />
      <div
        className="absolute right-0 top-10 h-80 w-80 rounded-full bg-accent-pink/30 blur-3xl animate-drift"
        style={{ animationDelay: '-6s' }}
      />
      <div
        className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-accent-cyan/25 blur-3xl animate-drift"
        style={{ animationDelay: '-12s' }}
      />
      <div
        className="absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          maskImage: 'radial-gradient(circle at center, black, transparent 75%)',
        }}
      />
    </div>
  );
}
