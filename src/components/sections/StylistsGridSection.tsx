import { motion, useReducedMotion } from 'motion/react';
import { STYLISTS } from '../../data/stylists';
import { EASE_OUT_EXPO } from '../../lib/motion';
import { BlurWordReveal } from '../ui/BlurWordReveal';
import { Button } from '../ui/Button';
import { SectionChip } from '../ui/SectionChip';
import { StylistCard } from '../ui/StylistCard';

interface StylistsGridSectionProps {
  sectionIndex?: string;
  surface?: 'base' | 'alt';
  staggered?: boolean;
  showViewAllButton?: boolean;
}

/**
 * Exact 1:1 port of Scissor's `Stylists` section (HpViIR2qE80...mjs `framer-3e61q7`):
 * - Desktop (>=1200px): sticky left Heading Column (flex 1, top 120px, gap 36px) + 80px gap +
 *   Right staggered 2-column grid (flex 1.6, col gap 24px, row gap 56px, Column B pt 140px)
 * - Tablet (810-1199px): stacked gap 56px, 2 columns below with Column B pt 96px
 * - Mobile (<810px): stacked gap 48px, 1 column with gap 40px, pt 0
 */
export function StylistsGridSection({
  sectionIndex = '06',
  surface = 'alt',
  staggered = true,
  showViewAllButton = true,
}: StylistsGridSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const bgClass = surface === 'alt' ? 'bg-hs-surface-alt' : 'bg-hs-surface';
  const columnA = STYLISTS.slice(0, 2);
  const columnB = STYLISTS.slice(2, 4);

  return (
    <section aria-label="Meet the stylists" className={`hs-band-major ${bgClass}`}>
      <div className="hs-outer">
        {/* Exact Scissor container gaps: 48px mobile, 56px tablet, 80px desktop */}
        <div className="flex flex-col gap-12 tablet:gap-14 desktop:flex-row desktop:items-start desktop:gap-20">
          {/* Heading Column: relative gap-28px <1200px; sticky top:120px flex-1 gap-36px >=1200px */}
          <div className="flex w-full flex-col items-start gap-7 desktop:sticky desktop:top-[120px] desktop:flex-1 desktop:gap-9">
            <div className="flex w-full flex-col items-start gap-6">
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
              >
                <SectionChip index={sectionIndex} label="Meet the team" />
              </motion.div>

              <div className="flex w-full flex-col items-start gap-5">
                <h2 className="type-h2 text-hs-indigo">
                  <BlurWordReveal
                    segments={[
                      { text: 'Good hands behind', className: 'text-hs-indigo' },
                      { text: 'every chair.', className: 'text-hs-rose-dark' },
                    ]}
                    trigger="inView"
                    blurPx={8}
                    startDelay={0.05}
                    stagger={0.07}
                    duration={0.9}
                  />
                </h2>

                <motion.p
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 1, delay: 0.15, ease: EASE_OUT_EXPO }}
                  className="type-lead max-w-[420px] text-hs-muted"
                >
                  Barbers, wig stylists, colourists, and natural hair pros working on one
                  warm floor. Pick the person who gets your hair best.
                </motion.p>
              </div>
            </div>

            {showViewAllButton && (
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 1, delay: 0.25, ease: EASE_OUT_EXPO }}
              >
                <Button to="/stylists" variant="indigo" showArrow>
                  Meet all stylists
                </Button>
              </motion.div>
            )}
          </div>

          {/* Right Staggered 2-Column Portrait Grid (flex 1.6 on desktop, gap 40px mobile / 24px tablet+desktop) */}
          <div className="flex w-full flex-col gap-10 tablet:flex-row tablet:items-start tablet:gap-6 desktop:flex-[1.6]">
            {/* Column A: y:40 -> 0, delay 0.05s, duration 1.0s */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1, delay: 0.05, ease: EASE_OUT_EXPO }}
              className="flex w-full flex-col gap-10 tablet:flex-1 tablet:gap-14"
            >
              {columnA.map((stylist) => (
                <StylistCard key={stylist.slug} stylist={stylist} />
              ))}
            </motion.div>

            {/* Column B: y:40 -> 0, delay 0.15s, duration 1.0s; pt-0 mobile, pt-96px tablet, pt-140px desktop */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1, delay: 0.15, ease: EASE_OUT_EXPO }}
              className={`flex w-full flex-col gap-10 tablet:flex-1 tablet:gap-14 ${
                staggered ? 'tablet:pt-[96px] desktop:pt-[140px]' : ''
              }`}
            >
              {columnB.map((stylist) => (
                <StylistCard key={stylist.slug} stylist={stylist} />
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
