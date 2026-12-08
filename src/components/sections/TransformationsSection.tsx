import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { TRANSFORMATION_CASES } from '../../data/home';
import { EASE_OUT_EXPO } from '../../lib/motion';
import { BeforeAfterSlider } from '../motion/BeforeAfterSlider';
import { Button } from '../ui/Button';
import { SectionHeader } from '../ui/SectionHeader';

export function TransformationsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = TRANSFORMATION_CASES[activeIndex] ?? TRANSFORMATION_CASES[0];

  return (
    <section className="hs-band-major bg-hs-surface">
      <div className="hs-outer space-y-12 lg:space-y-14">
        <SectionHeader
          index="05"
          eyebrow="Transformations"
          title="Before and after,"
          titleAccent="no filters."
          description="Slide the bar across to see the difference. Real clients, real hair, photographed right on our salon floor."
        />

        {/* Editorial Underline Tab Bar matching Scissor (gap: 40px, bottom hairline) */}
        <nav
          role="tablist"
          aria-label="Transformation cases"
          className="flex items-end gap-8 overflow-x-auto border-b border-hs-border sm:gap-10"
        >
          {TRANSFORMATION_CASES.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`relative inline-flex shrink-0 items-center gap-2.5 pb-4 text-[16px] font-medium transition-colors duration-200 cursor-pointer ${
                  isActive
                    ? 'text-hs-indigo'
                    : 'text-hs-muted hover:text-hs-indigo'
                }`}
              >
                <span
                  className={`hs-tabular text-[12px] ${
                    isActive ? 'text-hs-rose-dark' : 'text-hs-muted/70'
                  }`}
                >
                  0{idx + 1}
                </span>
                <span>{item.tabLabel}</span>
                {isActive && (
                  <motion.span
                    layoutId="transformation-tab-underline"
                    className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-hs-rose"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Case Row: Stacked <1200px, Horizontal Split >=1200px (gap: 48px) */}
        <div className="flex flex-col gap-10 desktop:flex-row desktop:items-start desktop:gap-12">
          <div className="w-full desktop:flex-[1.35]">
            <BeforeAfterSlider
              key={current.id}
              beforeImage={current.beforeImage}
              beforeAlt={current.beforeAlt}
              afterImage={current.afterImage}
              afterAlt={current.afterAlt}
            />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
              className="flex w-full flex-col justify-between gap-9 desktop:flex-1 desktop:pt-2"
            >
              <div className="space-y-4">
                <h3 className="type-h3-lg text-hs-indigo">{current.headline}</h3>
                <p className="type-body text-hs-muted">{current.description}</p>
              </div>

              <dl className="divide-y divide-hs-border border-y border-hs-border">
                <div className="flex items-center justify-between gap-4 py-4">
                  <dt className="type-meta text-hs-muted">Service</dt>
                  <dd className="text-[15px] font-medium text-hs-indigo text-right">
                    {current.serviceName}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-4">
                  <dt className="type-meta text-hs-muted">Time in chair</dt>
                  <dd className="hs-tabular text-[15px] font-medium text-hs-indigo">
                    {current.duration}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-4">
                  <dt className="type-meta text-hs-muted">Stylist</dt>
                  <dd className="text-[15px] font-medium text-hs-indigo">
                    <Link
                      to={`/stylists/${current.stylistSlug}`}
                      className="underline decoration-hs-border underline-offset-4 transition-colors hover:text-hs-rose-dark hover:decoration-hs-rose-dark"
                    >
                      {current.stylistLabel}
                    </Link>
                  </dd>
                </div>
              </dl>

              <div>
                <Button
                  to={`/?service=${current.serviceId}&stylist=${current.stylistSlug}#booking`}
                  variant="indigo"
                  showArrow
                >
                  Book this look
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
