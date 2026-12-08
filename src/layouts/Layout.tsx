import { lazy, Suspense } from 'react';
import type { ReactNode } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollProgress from '@/components/ui/ScrollProgress';
import CustomCursor from '@/components/ui/CustomCursor';

const SceneCanvas = lazy(() => import('@/components/three/SceneCanvas'));

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen bg-slate-50 dark:bg-[#05070c] text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <ScrollProgress />
      <CustomCursor />
      <Suspense fallback={<div className="fixed inset-0 z-0 bg-slate-50 dark:bg-[#05070c]" aria-hidden="true" />}>
        <SceneCanvas />
      </Suspense>
      <Navbar />
      <main className="relative z-10">{children}</main>
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
