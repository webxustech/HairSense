import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Minus, Plus } from 'lucide-react';
import { BRANCHES } from '../../data/brand';
import { FAQ_ITEMS } from '../../data/home';
import { EASE_OUT_EXPO, SPRING_SNAPPY } from '../../lib/motion';
import { BlurWordReveal } from '../ui/BlurWordReveal';
import { Button } from '../ui/Button';
import { SectionChip } from '../ui/SectionChip';

interface FaqSectionProps {
  sectionIndex?: string;
  surface?: 'base' | 'alt';
}

export function FaqSection({ sectionIndex = '10', surface = 'base' }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);
  const shouldReduceMotion = useReducedMotion();
  const bgClass = surface === 'alt' ? 'bg-hs-surface-alt' : 'bg-hs-surface';

  return (
    <section
      aria-label="Frequently asked questions"
      className={`hs-band-major ${bgClass}`}
    >
      <div className="hs-outer">
        {/* Exact Scissor Layout: stacked gap-40px mobile / 48px tablet; flex-row gap-80px >=1200px */}
        <div className="flex flex-col gap-10 tablet:gap-12 desktop:flex-row desktop:items-start desktop:gap-20">
          {/* Heading Column (relative <1200px, sticky top:120px flex-1 gap-8 >=1200px) */}
          <div className="flex w-full flex-col items-start gap-7 desktop:sticky desktop:top-[120px] desktop:flex-1 desktop:gap-8">
            <div className="flex w-full flex-col items-start gap-6">
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
              >
                <SectionChip index={sectionIndex} label="FAQ" />
              </motion.div>

              <div className="flex w-full flex-col items-start gap-5">
                <h2 className="type-h2 text-hs-indigo">
                  <BlurWordReveal
                    segments={[
                      { text: 'Questions,', className: 'text-hs-indigo' },
                      { text: 'answered.', className: 'text-hs-rose-dark' },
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
                  className="type-lead max-w-[400px] text-hs-muted"
                >
                  Have a quick question about prices, home service, or bridal groups? Give our
                  desk a call and we will gladly sort you out.
                </motion.p>
              </div>
            </div>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 1, delay: 0.25, ease: EASE_OUT_EXPO }}
            >
              <Button href={BRANCHES[0].phoneHref} variant="outline" showArrow>
                Call the salon
              </Button>
            </motion.div>
          </div>

          {/* 6 Expandable Questions (flex 1.5 on desktop, y:32 -> 0 delay 0.1s duration 1s) */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1, delay: 0.1, ease: EASE_OUT_EXPO }}
            className="w-full border-b border-hs-border desktop:flex-[1.5]"
          >
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              const answerId = `faq-answer-${item.id}`;
              return (
                <div key={item.id} className="border-t border-hs-border">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="group flex w-full cursor-pointer items-center justify-between gap-6 py-7 text-left"
                    >
                      <span
                        className={`type-h4 flex-1 transition-colors duration-200 ${
                          isOpen
                            ? 'text-hs-rose-dark'
                            : 'text-hs-indigo group-hover:text-hs-rose-dark'
                        }`}
                      >
                        {item.question}
                      </span>
                      <span
                        className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${
                          isOpen
                            ? 'border-hs-indigo bg-hs-indigo text-hs-surface'
                            : 'border-hs-border bg-transparent text-hs-indigo group-hover:border-hs-indigo group-hover:bg-hs-indigo group-hover:text-hs-surface'
                        }`}
                        aria-hidden="true"
                      >
                        {isOpen ? (
                          <Minus className="h-[18px] w-[18px]" strokeWidth={1.5} />
                        ) : (
                          <Plus className="h-[18px] w-[18px]" strokeWidth={1.5} />
                        )}
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={answerId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={SPRING_SNAPPY}
                        className="overflow-hidden"
                      >
                        <div className="pb-8 pr-0 tablet:pr-[68px]">
                          <p className="type-lead max-w-[600px] text-hs-muted">{item.answer}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
