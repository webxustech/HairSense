import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { EASE_OUT_EXPO } from '../../lib/motion';
import { BlurWordReveal } from './BlurWordReveal';
import { SectionChip } from './SectionChip';

interface PageHeroProps {
  index: string;
  eyebrow: string;
  title: string;
  titleAccent?: string;
  intro: string;
  image: string;
  imageAlt: string;
  action?: ReactNode;
  minHeightClassName?: string;
}

/**
 * Exact 1:1 port of Scissor's `Page Hero` component (YNSB4JGge.B_DPggML.mjs):
 * - Outer wrapper: 100vh (min-h 660px mobile, 560px tablet/desktop), p-2 tablet:p-4
 * - Full-bleed rounded-[4px] Hero Frame with 1.8s scale 1.12 -> 1 photo reveal
 * - Exact Scissor vertical top-and-bottom shade gradient (.hs-page-hero-shade)
 * - Bottom Row max-w-[1224px]: stacked Title + Title Accent (80/64/44px, blur 10px word reveal)
 *   paired with frosted glass 380px Intro Card (blur 16px, y:32 -> 0, delay 0.6s)
 */
export function PageHero({
  index,
  eyebrow,
  title,
  titleAccent,
  intro,
  image,
  imageAlt,
  action,
  minHeightClassName = 'h-[100dvh] min-h-[660px] tablet:h-screen tablet:min-h-[560px]',
}: PageHeroProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      className={`w-full bg-hs-surface p-2 tablet:p-4 ${minHeightClassName}`}
    >
      <div className="on-dark relative flex h-full w-full flex-col items-center justify-end overflow-clip rounded-[4px] bg-hs-indigo-950 px-5 pb-5 pt-[112px] tablet:px-12 tablet:pb-12 tablet:pt-[168px]">
        {/* Background Photo: exact Scissor 1.8s scale 1.12 -> 1.0 + opacity fade */}
        <motion.img
          src={image}
          alt={imageAlt}
          loading="eager"
          fetchPriority="high"
          initial={shouldReduceMotion ? false : { opacity: 0.001, scale: 1.12 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.8, delay: 0, ease: EASE_OUT_EXPO }}
          className="absolute inset-0 h-full w-full object-cover object-center will-change-transform"
        />

        {/* Exact Scissor vertical Shade (0% -> 26% -> 34% -> 92% desktop; 0% -> 20% -> 24% -> 72% mobile) */}
        <div
          className="hs-page-hero-shade pointer-events-none absolute inset-0"
          aria-hidden="true"
        />

        {/* Bottom Row (max-w 1224px, gap 24px mobile, flex-row items-end gap-y-8 gap-x-16 >=810px) */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1224px] flex-col items-start gap-6 tablet:flex-row tablet:flex-wrap tablet:items-end tablet:gap-x-16 tablet:gap-y-8">
          {/* Heading Group (flex: 1, max-w 800px, min-w 340px on >=810px, gap 24px mobile / 28px desktop) */}
          <div className="flex w-full flex-col items-start gap-6 tablet:min-w-[340px] tablet:max-w-[800px] tablet:flex-1 tablet:gap-7">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0.001, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.1, ease: EASE_OUT_EXPO }}
            >
              <SectionChip index={index} label={eyebrow} tone="on-photo" />
            </motion.div>

            {/* Title Group: stacked lines (Title white + Title Accent soft rose) at 80/64/44px */}
            <div className="flex w-full flex-col items-start gap-0">
              <h1 className="type-page-hero text-hs-surface">
                <BlurWordReveal
                  segments={[{ text: title }]}
                  trigger="mount"
                  blurPx={10}
                  startDelay={0.2}
                  stagger={0.06}
                  duration={0.9}
                />
              </h1>
              {titleAccent && (
                <p className="type-page-hero text-hs-rose-soft">
                  <BlurWordReveal
                    segments={[{ text: titleAccent }]}
                    trigger="mount"
                    blurPx={10}
                    startDelay={0.4}
                    stagger={0.06}
                    duration={0.9}
                  />
                </p>
              )}
            </div>
          </div>

          {/* Frosted Glass Intro Card (exact width 380px, padding 28px / 20px mobile, radius 2px, blur 16px) */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0.001, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6, ease: EASE_OUT_EXPO }}
            className="flex w-full shrink-0 flex-col items-start gap-5 rounded-[2px] border border-[rgba(248,247,250,0.24)] bg-[rgba(248,247,250,0.12)] p-5 backdrop-blur-[16px] tablet:w-[380px] tablet:gap-6 tablet:p-7"
          >
            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0.001, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.5, ease: EASE_OUT_EXPO }}
              className="type-lead text-hs-surface"
            >
              {intro}
            </motion.p>
            {action && (
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0.001, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.6, ease: EASE_OUT_EXPO }}
              >
                {action}
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
