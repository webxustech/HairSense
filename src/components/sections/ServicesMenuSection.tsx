import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Minus, Plus } from 'lucide-react';
import { SERVICE_CATEGORIES } from '../../data/services';
import { EASE_OUT_EXPO, SPRING_SNAPPY } from '../../lib/motion';
import type { ServiceCategoryId } from '../../types/domain';
import { BlurWordReveal } from '../ui/BlurWordReveal';
import { Button } from '../ui/Button';
import { MediaFrame } from '../ui/MediaFrame';
import { SectionChip } from '../ui/SectionChip';
import { TagPill } from '../ui/TagPill';

interface ServicesMenuSectionProps {
  sectionIndex?: string;
  defaultOpenId?: ServiceCategoryId;
  surface?: 'alt' | 'base';
}

export function ServicesMenuSection({
  sectionIndex = '03',
  defaultOpenId = 'braids',
  surface = 'alt',
}: ServicesMenuSectionProps) {
  const [openId, setOpenId] = useState<ServiceCategoryId | null>(defaultOpenId);
  const shouldReduceMotion = useReducedMotion();
  const { pathname } = useLocation();

  const bgClass = surface === 'alt' ? 'bg-hs-surface-alt' : 'bg-hs-surface';
  const bookingBasePath = pathname === '/services' ? '/services' : '/';

  return (
    <section id="services" aria-label="Service menu" className={`hs-band-major ${bgClass}`}>
      <div className="hs-outer space-y-10 tablet:space-y-12 desktop:space-y-16">
        {/* Exact Scissor Heading Row: stacked gap-6 <1200px, horizontal 2:1 gap-14 >=1200px */}
        <div className="flex flex-col items-start gap-6 desktop:flex-row desktop:items-end desktop:gap-14">
          <div className="w-full space-y-6 desktop:flex-[2]">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
            >
              <SectionChip index={sectionIndex} label="Service menu" />
            </motion.div>

            <h2 className="type-h2 text-hs-indigo">
              <BlurWordReveal
                segments={[
                  { text: 'One menu for', className: 'text-hs-indigo' },
                  { text: 'every look you love.', className: 'text-hs-rose-dark' },
                ]}
                trigger="inView"
                blurPx={8}
                startDelay={0.05}
                stagger={0.07}
                duration={0.9}
              />
            </h2>
          </div>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.9, delay: 0.15, ease: EASE_OUT_EXPO }}
            className="type-lead w-full max-w-[520px] text-hs-muted desktop:max-w-none desktop:flex-1"
          >
            Braids, wigs, hair treatments, sharp men&apos;s grooming, nails, and bridal glam. Clear
            Naira prices confirmed at the mirror before we begin.
          </motion.p>
        </div>

        {/* Exact Scissor Service Categories Accordion with 0s/0.08s/0.16s/0.24s stagger */}
        <div className="border-b border-hs-border">
          {SERVICE_CATEGORIES.map((category, idx) => {
            const isOpen = openId === category.id;
            const panelId = `service-category-${category.id}`;

            return (
              <motion.div
                key={category.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.9, delay: idx * 0.08, ease: EASE_OUT_EXPO }}
                className="border-t border-hs-border"
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : category.id)}
                    className="group flex w-full cursor-pointer items-center gap-4 py-6 text-left tablet:gap-8 tablet:py-8"
                  >
                    {/* Exact Scissor Number width: 28px mobile / 56px tablet+desktop */}
                    <span className="hs-tabular type-chip w-7 shrink-0 text-hs-rose-dark tablet:w-14">
                      {category.index}
                    </span>

                    {/* Exact Scissor Title Group: Title stacked over Tags (gap-3.5 / 14px) */}
                    <div className="flex flex-1 flex-col items-start gap-3.5">
                      <span
                        className={`type-h3-lg transition-colors duration-200 ${
                          isOpen
                            ? 'text-hs-rose-dark'
                            : 'text-hs-indigo group-hover:text-hs-rose-dark'
                        }`}
                      >
                        {category.title}
                      </span>
                      <div className="flex flex-wrap items-center gap-2">
                        {category.tags.map((tag) => (
                          <TagPill key={tag} label={tag} />
                        ))}
                      </div>
                    </div>

                    {/* Exact Scissor Toggle: 44px mobile / 56px tablet+desktop, 2px radius, Plus <-> Minus */}
                    <span
                      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[2px] border border-hs-indigo transition-colors duration-200 tablet:h-14 tablet:w-14 ${
                        isOpen
                          ? 'bg-hs-indigo text-hs-surface'
                          : 'bg-transparent text-hs-indigo group-hover:bg-hs-indigo group-hover:text-hs-surface'
                      }`}
                      aria-hidden="true"
                    >
                      {isOpen ? (
                        <Minus className="h-5 w-5" strokeWidth={1.5} />
                      ) : (
                        <Plus className="h-5 w-5" strokeWidth={1.5} />
                      )}
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={SPRING_SNAPPY}
                      className="overflow-hidden"
                    >
                      {/* Exact Scissor Details: 28px gap pb-8 mobile; flex-row flex-wrap 48px gap pb-12 pl-88px >=810px */}
                      <div className="flex flex-col gap-7 pb-8 pt-0 tablet:flex-row tablet:flex-wrap tablet:items-start tablet:gap-12 tablet:pb-12 tablet:pl-[88px]">
                        {/* Exact Scissor Photo: 260px height mobile, 440px height >=810px, 2px radius */}
                        <div className="w-full tablet:min-w-[300px] tablet:flex-1">
                          <MediaFrame
                            src={category.image}
                            alt={category.imageAlt}
                            aspectClassName="h-[260px] w-full tablet:h-[440px]"
                            className="rounded-[2px]"
                          />
                        </div>

                        {/* Exact Scissor Service List (flex 1.2, min-w 320px, gap 28px) */}
                        <div className="flex w-full flex-col items-start gap-7 tablet:min-w-[320px] tablet:flex-[1.2]">
                          <p className="type-lead max-w-[460px] text-hs-muted">
                            {category.intro}
                          </p>

                          <div className="w-full border-t border-hs-border">
                            {category.items.map((item) => (
                              <Link
                                key={item.id}
                                to={`${bookingBasePath}?service=${item.id}#booking`}
                                className="group/row flex w-full items-start justify-between gap-6 border-b border-hs-border py-[22px] transition-colors"
                              >
                                <div className="flex-1 space-y-1.5">
                                  <h4 className="type-h4 text-hs-indigo transition-colors group-hover/row:text-hs-rose-dark">
                                    {item.name}
                                  </h4>
                                  <p className="type-meta text-hs-muted">{item.detail}</p>
                                </div>

                                <div className="flex shrink-0 flex-col items-end gap-1.5 text-right">
                                  <span className="hs-tabular type-price whitespace-nowrap text-hs-indigo">
                                    {item.priceLabel}
                                  </span>
                                  <span className="hs-tabular type-chip whitespace-nowrap text-hs-muted">
                                    {item.duration}
                                  </span>
                                </div>
                              </Link>
                            ))}
                          </div>

                          <Button
                            to={`${bookingBasePath}?service=${category.items[0].id}#booking`}
                            variant="indigo"
                            showArrow
                          >
                            Book a chair
                          </Button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
