import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Star } from 'lucide-react';
import { BRAND } from '../../data/brand';
import { CLIENT_REVIEWS, REVIEW_TICKER_ITEMS } from '../../data/home';
import { EASE_OUT_EXPO } from '../../lib/motion';
import { MarqueeTicker } from '../motion/MarqueeTicker';
import { MediaFrame } from '../ui/MediaFrame';
import { SectionChip } from '../ui/SectionChip';

interface ClientReviewsSectionProps {
  sectionIndex?: string;
  surface?: 'base' | 'alt';
}

/**
 * Exact 1:1 port of Scissor's Client Reviews section (xTroTV3OJ.CuhqJ8K7.mjs):
 * - Top Row (Chip + 5-star Rating proof, y:16 -> 0 0.8s)
 * - Review Stage (flex 1.4 Quote Column + flex 1 aspect-[17/20] Client Photo, gap 80px, y:40 -> 0 delay 0.1s 1.0s)
 * - 64x64px circular Avatar selector with 4px inset ring padding + 2px accent active border
 * - Floating tonal Review Chips ticker (padding 14px 20px, radius 2px, 12px gap, 10%/90% edge mask)
 */
export function ClientReviewsSection({
  sectionIndex = '08',
  surface = 'base',
}: ClientReviewsSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const current = CLIENT_REVIEWS[activeIndex] ?? CLIENT_REVIEWS[0];

  const bgClass = surface === 'alt' ? 'bg-hs-surface-alt' : 'bg-hs-surface';
  const chipBgClass = surface === 'alt' ? 'bg-hs-surface' : 'bg-hs-surface-alt';

  const tickerNodes = REVIEW_TICKER_ITEMS.map((item) => (
    <div
      key={`${item.author}-${item.quote}`}
      className={`flex items-center gap-3 rounded-[2px] px-5 py-3.5 ${chipBgClass}`}
    >
      <Star
        className="h-4 w-4 shrink-0 fill-hs-rose-dark text-hs-rose-dark"
        aria-hidden="true"
      />
      <span className="type-ui whitespace-nowrap text-hs-indigo">{item.quote}</span>
      <span className="type-chip whitespace-nowrap text-hs-muted">{item.author}</span>
    </div>
  ));

  return (
    <section
      id="reviews"
      aria-label="Client reviews"
      className={`hs-band-major flex flex-col gap-14 overflow-clip tablet:gap-[72px] desktop:gap-24 ${bgClass}`}
    >
      <div className="hs-outer flex flex-col gap-10 tablet:gap-14 desktop:gap-16">
        {/* Top Row: Stacked <810px (gap 12px), Horizontal >=810px, y:16 -> 0 0.8s */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
          className="flex flex-col items-start justify-between gap-3 tablet:flex-row tablet:items-center"
        >
          <SectionChip index={sectionIndex} label="Client reviews" />
          <div className="inline-flex items-center gap-3">
            <div className="flex items-center gap-0.5 text-hs-rose-dark" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <span className="hs-tabular type-meta font-medium text-hs-indigo">
              {BRAND.ratingLabel}
            </span>
          </div>
        </motion.div>

        {/* Review Stage: Stacked <1200px, Horizontal flex 1.4 : 1 (gap 80px) >=1200px, y:40 -> 0 delay 0.1s */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1, delay: 0.1, ease: EASE_OUT_EXPO }}
          className="flex flex-col items-start gap-12 desktop:flex-row desktop:items-center desktop:gap-20"
        >
          <div className="flex w-full flex-col items-start gap-9 desktop:min-w-[300px] desktop:flex-[1.4] desktop:gap-11">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={current.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -14 }}
                transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
                className="flex w-full flex-col items-start gap-7"
              >
                <span
                  className="block w-12 font-serif text-[64px] leading-[0.8] text-hs-rose-dark"
                  aria-hidden="true"
                >
                  “
                </span>
                <p className="type-statement text-hs-indigo">{current.quote}</p>
                <footer className="flex flex-col items-start gap-1">
                  <p className="type-h4 text-hs-indigo">{current.author}</p>
                  <p className="type-meta text-hs-muted">{current.serviceLabel}</p>
                </footer>
              </motion.blockquote>
            </AnimatePresence>

            {/* Exact Scissor Circular Avatar Selector (64x64px, 4px inset padding, 1px border -> 2px accent active) */}
            <div
              role="tablist"
              aria-label="Select client review"
              className="flex items-center gap-3"
            >
              {CLIENT_REVIEWS.map((review, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={review.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Read review by ${review.author}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`group/avatar relative flex h-16 w-16 cursor-pointer items-center justify-center rounded-full p-1 transition-all duration-200 ${
                      isActive
                        ? 'border-2 border-hs-rose-dark'
                        : 'border border-hs-border hover:border-hs-indigo'
                    }`}
                  >
                    <span className="block h-full w-full overflow-hidden rounded-full">
                      <img
                        src={review.image}
                        alt=""
                        aria-hidden="true"
                        width={64}
                        height={64}
                        loading="lazy"
                        decoding="async"
                        className={`h-full w-full object-cover transition-opacity duration-200 ${
                          isActive
                            ? 'opacity-100'
                            : 'opacity-50 group-hover/avatar:opacity-100'
                        }`}
                      />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
              className="w-full max-w-[520px] desktop:min-w-[280px] desktop:max-w-none desktop:flex-1"
            >
              <MediaFrame
                src={current.image}
                alt={current.imageAlt}
                aspectClassName="aspect-[17/20]"
                className="rounded-[2px]"
              />
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Exact Scissor Floating Review Chips Ticker (12px gap, 10%/90% fade mask, py-1) */}
      <div className="w-full py-1">
        <MarqueeTicker
          items={tickerNodes}
          durationSeconds={42}
          showDivider={false}
          itemClassName="!gap-0 !px-1.5"
        />
      </div>
    </section>
  );
}
