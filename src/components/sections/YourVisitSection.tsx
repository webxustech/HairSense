import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import { VISIT_STEPS } from '../../data/home';
import { EASE_OUT_EXPO } from '../../lib/motion';
import type { VisitStep } from '../../types/domain';
import { BlurWordReveal } from '../ui/BlurWordReveal';
import { Button } from '../ui/Button';
import { MediaFrame } from '../ui/MediaFrame';
import { SectionChip } from '../ui/SectionChip';

/**
 * Exact constants extracted from Scissor's Your Visit component (U8td0SxwI.k1D4YGHW.mjs):
 * - Breakpoint: (min-width: 1200px)
 * - Rise distance: Ze = 800px
 * - Spring physics: Qe = { stiffness: 229, damping: 60, mass: 1 }
 * - Scroll markers: et = 5 markers x tt = 0.4 (40vh each = 200vh scroll track + 100vh stage)
 */
const DESKTOP_MEDIA_QUERY = '(min-width: 1200px)';
const RISE_OFFSET_PX = 800;
const STEP_SPRING = { stiffness: 229, damping: 60, mass: 1 } as const;
const MARKER_COUNT = 5;
const MARKER_VH_RATIO = 0.4;

interface DesktopRiseStepProps {
  step: VisitStep;
  stepIndex: number;
  sectionRef: React.RefObject<HTMLElement | null>;
}

/**
 * Exact port of Scissor's `We(stepIndex)` + `Ge` scroll-driven rise animation.
 * Each column rises sequentially from y=800px, opacity=0 into y=0, opacity=1
 * as the user scrolls past its 40vh scroll marker.
 */
function DesktopRiseStep({ step, stepIndex, sectionRef }: DesktopRiseStepProps) {
  const [isScrollAnimActive, setIsScrollAnimActive] = useState(false);
  const rawProgress = useMotionValue(0);
  const smoothProgress = useSpring(rawProgress, STEP_SPRING);
  const y = useTransform(smoothProgress, [0, 1], [RISE_OFFSET_PX, 0]);

  useEffect(() => {
    const desktopMq = window.matchMedia(DESKTOP_MEDIA_QUERY);
    const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');

    const updateProgress = () => {
      const sectionEl = sectionRef.current;
      if (!sectionEl) {
        rawProgress.set(1);
        return;
      }
      const markerPx = window.innerHeight * MARKER_VH_RATIO;
      const thresholdBottom =
        sectionEl.getBoundingClientRect().bottom -
        (MARKER_COUNT - stepIndex) * markerPx;
      const progress = (window.innerHeight - thresholdBottom) / markerPx;
      rawProgress.set(Math.min(1, Math.max(0, progress)));
    };

    let isListening = false;

    const syncMode = () => {
      const active = desktopMq.matches && !reducedMq.matches;
      setIsScrollAnimActive(active);

      if (active && !isListening) {
        window.addEventListener('scroll', updateProgress, { passive: true });
        isListening = true;
      } else if (!active && isListening) {
        window.removeEventListener('scroll', updateProgress);
        isListening = false;
      }

      if (active) {
        updateProgress();
      } else {
        rawProgress.set(1);
      }
      smoothProgress.jump(rawProgress.get());
    };

    syncMode();
    window.addEventListener('resize', syncMode);
    desktopMq.addEventListener('change', syncMode);
    reducedMq.addEventListener('change', syncMode);

    return () => {
      if (isListening) {
        window.removeEventListener('scroll', updateProgress);
      }
      window.removeEventListener('resize', syncMode);
      desktopMq.removeEventListener('change', syncMode);
      reducedMq.removeEventListener('change', syncMode);
    };
  }, [rawProgress, smoothProgress, sectionRef, stepIndex]);

  return (
    <motion.article
      style={isScrollAnimActive ? { y, opacity: smoothProgress } : undefined}
      className="flex min-w-[240px] flex-1 flex-col will-change-transform"
    >
      {/* Image Wrap (exact Scissor pr-6 padding + 2px photo radius) */}
      <div className="w-full pr-6">
        <MediaFrame
          src={step.image}
          alt={step.imageAlt}
          tone="dark"
          aspectClassName="aspect-[3/2]"
          className="rounded-[2px]"
        />
      </div>

      {/* Horizontal Marker: Solid Rose Dot + Connecting Hairline */}
      <div className="my-7 flex w-full items-center">
        <span
          className="h-2.5 w-2.5 shrink-0 rounded-full bg-hs-rose"
          aria-hidden="true"
        />
        <span className="h-[1px] flex-1 bg-hs-indigo-800" aria-hidden="true" />
      </div>

      {/* Step Content */}
      <div className="flex flex-1 flex-col justify-between gap-6 pr-6">
        <div className="space-y-3">
          <p className="hs-tabular type-chip text-hs-rose-soft">{step.stepLabel}</p>
          <h3 className="type-h3 text-white">{step.title}</h3>
          <p className="type-meta text-hs-muted-light">{step.description}</p>
        </div>
        <p className="hs-tabular type-chip text-hs-muted-light/85">{step.duration}</p>
      </div>
    </motion.article>
  );
}

interface YourVisitSectionProps {
  sectionIndex?: string;
}

export function YourVisitSection({ sectionIndex = '07' }: YourVisitSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { pathname } = useLocation();
  const bookingHref = pathname === '/services' ? '/services#booking' : '/#booking';

  return (
    <section
      id="your-visit"
      ref={sectionRef}
      aria-label="Your visit"
      className="on-dark relative w-full overflow-clip bg-hs-indigo-950 text-hs-surface"
    >
      {/* Pinned Stage (sticky top:0 min-h-screen on Desktop >=1200px; normal relative flow on Tablet & Mobile) */}
      <div className="relative z-10 flex w-full flex-col justify-center py-20 tablet:py-[100px] desktop:sticky desktop:top-0 desktop:min-h-screen desktop:pb-14 desktop:pt-[72px]">
        <div className="hs-outer space-y-12 tablet:space-y-14 desktop:space-y-11">
          {/* Heading Row: flex-col <1200px, horizontal flex 1.6 : 1 >=1200px */}
          <div className="flex flex-col items-start gap-7 desktop:flex-row desktop:items-end desktop:gap-14">
            {/* Heading Group (flex: 1.6) */}
            <div className="w-full space-y-6 desktop:flex-[1.6]">
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
              >
                <SectionChip index={sectionIndex} label="Your visit" tone="on-dark" />
              </motion.div>

              {/* Exact Scissor parent-synchronized word-by-word blur + lift reveal with accent "final mirror." */}
              <h2 className="type-h2 text-white">
                <BlurWordReveal
                  segments={[
                    { text: 'From first hello to the', className: 'text-white' },
                    { text: 'final mirror.', className: 'text-hs-rose-soft' },
                  ]}
                  trigger="inView"
                  blurPx={8}
                  yOffset={40}
                  startDelay={0.05}
                  stagger={0.07}
                  duration={0.9}
                />
              </h2>
            </div>

            {/* Intro Group (flex: 1 — exact y:24 -> 0, delay 0.15, duration 1.0 + Book a chair CTA) */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 1, delay: 0.15, ease: EASE_OUT_EXPO }}
              className="flex w-full max-w-[520px] flex-col items-start gap-7 desktop:max-w-none desktop:flex-1"
            >
              <p className="type-lead text-hs-muted-light">
                Four simple steps, zero waiting drama, and honest Naira pricing. Here is how
                every salon visit with HAIRSENSE works.
              </p>
              <Button to={bookingHref} variant="light" showArrow>
                Book your chair
              </Button>
            </motion.div>
          </div>

          {/* Desktop (>=1200px): 4 Horizontal Columns rising up sequentially from y=800px */}
          <div className="hidden w-full desktop:flex desktop:flex-row desktop:items-stretch">
            {VISIT_STEPS.map((step, idx) => (
              <DesktopRiseStep
                key={step.id}
                step={step}
                stepIndex={idx}
                sectionRef={sectionRef}
              />
            ))}
          </div>

          {/* Tablet (810-1199px: 2x2) & Mobile (<810px: 1-col) with Scissor exact y:48 -> 0 appear */}
          <div className="grid grid-cols-1 gap-12 tablet:grid-cols-2 tablet:gap-x-0 tablet:gap-y-14 desktop:hidden">
            {VISIT_STEPS.map((step, idx) => {
              const isRightColOnTablet = idx % 2 === 1;
              return (
                <motion.article
                  key={step.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 48 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.9,
                    delay: isRightColOnTablet ? 0.1 : 0,
                    ease: EASE_OUT_EXPO,
                  }}
                  className="flex flex-col"
                >
                  <div className="w-full tablet:pr-6">
                    <MediaFrame
                      src={step.image}
                      alt={step.imageAlt}
                      tone="dark"
                      aspectClassName="aspect-[3/2]"
                      className="rounded-[2px]"
                    />
                  </div>

                  <div className="my-6 flex w-full items-center">
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full bg-hs-rose"
                      aria-hidden="true"
                    />
                    <span
                      className="h-[1px] flex-1 bg-hs-indigo-800"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="space-y-3 tablet:pr-6">
                    <div className="flex items-center justify-between gap-2">
                      <span className="hs-tabular type-chip text-hs-rose-soft">
                        {step.stepLabel}
                      </span>
                      <span className="hs-tabular type-chip text-hs-muted-light/85">
                        {step.duration}
                      </span>
                    </div>
                    <h3 className="type-h3 text-white">{step.title}</h3>
                    <p className="type-meta text-hs-muted-light">{step.description}</p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>

      {/* Exact Scissor 5 Scroll Markers (5 x 40vh = 200vh scroll track on Desktop >=1200px only) */}
      <div className="pointer-events-none hidden desktop:block" aria-hidden="true">
        {Array.from({ length: MARKER_COUNT }).map((_, i) => (
          <div key={i} className="h-[40vh] w-full" />
        ))}
      </div>
    </section>
  );
}
