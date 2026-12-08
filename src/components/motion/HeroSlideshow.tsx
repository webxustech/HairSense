import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { EASE_CROSSFADE } from '../../lib/motion';
import type { HeroSlide } from '../../types/domain';

interface HeroSlideshowProps {
  slides: HeroSlide[];
  intervalMs?: number;
}

export function HeroSlideshow({ slides, intervalMs = 5500 }: HeroSlideshowProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (slides.length <= 1 || shouldReduceMotion) return;

    let timer: number | undefined;
    const start = () => {
      if (timer !== undefined) return;
      timer = window.setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % slides.length);
      }, intervalMs);
    };
    const stop = () => {
      if (timer !== undefined) {
        window.clearInterval(timer);
        timer = undefined;
      }
    };
    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };

    if (!document.hidden) start();
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      stop();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [slides.length, intervalMs, shouldReduceMotion]);

  // Gently prefetch only the next slide slightly before the transition so crossfade is instant without hurting LCP
  useEffect(() => {
    if (slides.length <= 1 || shouldReduceMotion) return;
    const nextSlide = slides[(activeIndex + 1) % slides.length];
    if (!nextSlide) return;
    const timer = window.setTimeout(() => {
      const img = new Image();
      img.decoding = 'async';
      img.src = nextSlide.image;
    }, Math.max(1500, intervalMs - 1800));
    return () => window.clearTimeout(timer);
  }, [activeIndex, slides, intervalMs, shouldReduceMotion]);

  const currentSlide = slides[activeIndex] ?? slides[0];
  if (!currentSlide) return null;

  return (
    <div className="absolute inset-0 overflow-hidden bg-hs-indigo-950" aria-hidden="true">
      <AnimatePresence mode="sync" initial={false}>
        <motion.div
          key={currentSlide.id}
          initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 1.07 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            opacity: { duration: shouldReduceMotion ? 0 : 1.15, ease: EASE_CROSSFADE },
            scale: {
              duration: shouldReduceMotion ? 0 : (intervalMs + 1150) / 1000,
              ease: 'linear',
            },
          }}
          className="absolute inset-0"
        >
          <img
            src={currentSlide.image}
            alt={currentSlide.alt}
            width={1376}
            height={768}
            loading="eager"
            decoding={activeIndex === 0 ? 'sync' : 'async'}
            fetchPriority={activeIndex === 0 ? 'high' : 'low'}
            className="h-full w-full object-cover object-center"
          />
        </motion.div>
      </AnimatePresence>

      {/* Exact Scissor directional scrims: left 90deg (0%->70%), bottom 0deg (0%->45%), subtle top nav */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: 'var(--hs-hero-scrim-left)' }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: 'var(--hs-hero-scrim-bottom)' }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: 'var(--hs-hero-scrim-top)' }}
      />

      {/* Subtle slide indicators */}
      {slides.length > 1 && (
        <div className="pointer-events-auto absolute right-6 top-24 z-20 hidden items-center gap-2 lg:flex">
          {slides.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View studio slide ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                idx === activeIndex
                  ? 'w-7 bg-hs-rose'
                  : 'w-2 bg-white/35 hover:bg-white/65'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
