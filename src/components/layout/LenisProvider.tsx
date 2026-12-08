import { useEffect, useRef, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import type Lenis from 'lenis';

interface LenisProviderProps {
  children: ReactNode;
}

/**
 * Dynamically loads Lenis smooth inertia scroll ONLY on non-touch desktop
 * devices after initial paint, pausing its rAF loop when the tab is hidden
 * and preserving native hardware scrolling on mobile/touch & reduced motion.
 */
export function LenisProvider({ children }: LenisProviderProps) {
  const lenisRef = useRef<Lenis | null>(null);
  const location = useLocation();

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;

    if (prefersReduced || isCoarsePointer) {
      return;
    }

    let isCancelled = false;
    let frameId = 0;
    let lenisInstance: Lenis | null = null;

    const startRaf = () => {
      if (isCancelled || !lenisInstance || frameId) return;
      const tick = (time: number) => {
        if (isCancelled || !lenisInstance) return;
        lenisInstance.raf(time);
        frameId = window.requestAnimationFrame(tick);
      };
      frameId = window.requestAnimationFrame(tick);
    };

    const stopRaf = () => {
      if (frameId) {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopRaf();
      } else {
        startRaf();
      }
    };

    const initLenis = async () => {
      const { default: LenisCtor } = await import('lenis');
      if (isCancelled) return;
      lenisInstance = new LenisCtor({
        lerp: 0.1,
        smoothWheel: true,
      });
      lenisRef.current = lenisInstance;
      document.addEventListener('visibilitychange', handleVisibilityChange);
      if (!document.hidden) {
        startRaf();
      }
    };

    // Defer Lenis chunk download & init until after first paint / idle
    let idleHandle: number | undefined;
    let timeoutHandle: number | undefined;

    if (typeof window.requestIdleCallback === 'function') {
      idleHandle = window.requestIdleCallback(() => {
        void initLenis();
      }, { timeout: 1200 });
    } else {
      timeoutHandle = globalThis.setTimeout(() => {
        void initLenis();
      }, 250);
    }

    return () => {
      isCancelled = true;
      if (idleHandle !== undefined && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleHandle);
      }
      if (timeoutHandle !== undefined) {
        globalThis.clearTimeout(timeoutHandle);
      }
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      stopRaf();
      lenisInstance?.destroy();
      lenisInstance = null;
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const hash = location.hash.replace('#', '');
    if (hash) {
      const timer = window.setTimeout(() => {
        const target = document.getElementById(hash);
        if (target) {
          if (lenisRef.current) {
            lenisRef.current.scrollTo(target, { offset: -96 });
          } else {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      }, 60);
      return () => window.clearTimeout(timer);
    }

    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }
    return undefined;
  }, [location.pathname, location.hash, location.search]);

  return <>{children}</>;
}
