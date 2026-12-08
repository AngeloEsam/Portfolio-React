import { Suspense, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { useTheme } from '@/contexts/ThemeContext';
import DigitalUniverse from './DigitalUniverse';

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

export default function SceneCanvas() {
  const { isDark } = useTheme();
  const [webglSupported] = useState(() =>
    typeof window !== 'undefined' ? detectWebGL() : true
  );
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', checkMobile, { passive: true });

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMqChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onMqChange);

    return () => {
      window.removeEventListener('resize', checkMobile);
      mq.removeEventListener('change', onMqChange);
    };
  }, []);

  if (!webglSupported) {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none bg-slate-50 dark:bg-[#05070c] transition-colors duration-300"
      >
        <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full bg-blue-500/15 blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-80 h-80 rounded-full bg-violet-500/15 blur-3xl" />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none bg-slate-50 dark:bg-[#05070c] transition-colors duration-300"
    >
      {/* Subtle radial vignette for contrast */}
      <div
        className="absolute inset-0 z-10 pointer-events-none transition-opacity duration-300"
        style={{
          background: isDark
            ? 'radial-gradient(circle at 70% 45%, rgba(37, 99, 235, 0.08) 0%, rgba(5, 7, 12, 0.65) 55%, rgba(5, 7, 12, 0.92) 100%)'
            : 'radial-gradient(circle at 70% 45%, rgba(59, 130, 246, 0.08) 0%, rgba(248, 250, 252, 0.55) 55%, rgba(248, 250, 252, 0.88) 100%)',
        }}
      />

      <Canvas
        dpr={isMobile ? [1, 1.5] : [1, 2]}
        camera={{ position: [0.6, 0, 6.2], fov: 48, near: 0.1, far: 50 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
      >
        <Suspense fallback={null}>
          <DigitalUniverse
            isMobile={isMobile}
            reducedMotion={reducedMotion}
            isDark={isDark}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
