import { Suspense, lazy, Component, type ReactNode, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { AuroraBackground } from './AuroraBackground';

// Lazy-loaded so a blocked Spline CDN never blocks first paint.
const Spline = lazy(() => import('@splinetool/react-spline'));

// Public demo scene — swap this constant for your own Spline scene URL.
const SCENE_URL = 'https://prod.spline.design/6Wq1u7GtiUxwfMs7/scene.splinecode';

class SplineBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

/** Animated glassy orb shown whenever the real 3D scene is unavailable. */
function FallbackOrb() {
  return (
    <div className="relative flex h-full min-h-[22rem] w-full items-center justify-center">
      <AuroraBackground />
      <motion.div
        className="relative h-56 w-56 rounded-full"
        animate={{ y: [0, -16, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          background:
            'radial-gradient(circle at 32% 28%, #c4b5fd, #6366f1 42%, #312e81 72%, #0b0b18)',
          boxShadow:
            '0 30px 80px -10px rgba(99,102,241,0.6), inset -20px -20px 60px rgba(0,0,0,0.45), inset 16px 16px 40px rgba(255,255,255,0.25)',
        }}
      >
        <div className="absolute left-10 top-9 h-16 w-16 rounded-full bg-white/40 blur-md" />
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="absolute inset-0 rounded-full border border-white/15"
            animate={{ rotate: 360 }}
            transition={{ duration: 14 + i * 6, repeat: Infinity, ease: 'linear' }}
            style={{ transform: `rotateX(${70 + i * 6}deg) scale(${1.25 + i * 0.18})` }}
          />
        ))}
      </motion.div>
    </div>
  );
}

export function SplineScene() {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  // If the scene hasn't loaded within a few seconds, assume it's blocked.
  useEffect(() => {
    const t = setTimeout(() => {
      if (!loaded) setFailed(true);
    }, 7000);
    return () => clearTimeout(t);
  }, [loaded]);

  if (failed) return <FallbackOrb />;

  return (
    <div className="relative h-full min-h-[22rem] w-full">
      <SplineBoundary fallback={<FallbackOrb />}>
        <Suspense fallback={<FallbackOrb />}>
          <Spline
            scene={SCENE_URL}
            onLoad={() => setLoaded(true)}
            onError={() => setFailed(true)}
          />
        </Suspense>
      </SplineBoundary>
    </div>
  );
}
