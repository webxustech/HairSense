import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { PAGE_HERO_IMAGES } from '../data/pages';
import { ADD_ON_ITEMS } from '../data/services';
import { EASE_OUT_EXPO } from '../lib/motion';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import { BookingSection } from '../components/sections/BookingSection';
import { FaqSection } from '../components/sections/FaqSection';
import { ServicesMenuSection } from '../components/sections/ServicesMenuSection';
import { YourVisitSection } from '../components/sections/YourVisitSection';
import { BlurWordReveal } from '../components/ui/BlurWordReveal';
import { Button } from '../components/ui/Button';
import { PageHero } from '../components/ui/PageHero';
import { SectionChip } from '../components/ui/SectionChip';

export function ServicesPage() {
  const shouldReduceMotion = useReducedMotion();

  useDocumentTitle(
    'Services & Naira Prices (₦) | HAIRSENSE Unisex Salon Nigeria',
    'Full Naira price list for braids, wig installation, hair treatments, men haircuts, nails, bridal makeup, and spa care in Lagos, Abuja, and Ilorin.',
  );

  return (
    <>
      {/* 01 PAGE HERO — Exact Scissor 100vh framed hero with 80/64/44px stacked title & glass intro card */}
      <PageHero
        index="01"
        eyebrow="Services"
        title="Every service,"
        titleAccent="priced clearly."
        intro="Braids, wigs, hair treatments, sharp fades, nails, and bridal glam in one place. Clear Naira prices, confirmed with you at the mirror before we begin."
        image={PAGE_HERO_IMAGES.services.image}
        imageAlt={PAGE_HERO_IMAGES.services.alt}
        action={
          <Button to="/services#booking" variant="light" showArrow>
            Book your chair
          </Button>
        }
      />

      {/* 02 FULL SERVICE MENU */}
      <ServicesMenuSection sectionIndex="02" defaultOpenId="braids" surface="alt" />

      {/* 03 ADD-ONS — Exact Scissor 2-col sticky split (1 : 1.7) + 2x3 Service Row grid */}
      <section aria-label="Add-ons" className="hs-band-major bg-hs-surface">
        <div className="hs-outer">
          <div className="flex flex-col gap-10 tablet:gap-12 desktop:flex-row desktop:items-start desktop:gap-20">
            {/* Left Heading Group (sticky top:120px on Desktop >=1200px) */}
            <div className="flex w-full flex-col items-start gap-6 desktop:sticky desktop:top-[120px] desktop:flex-1">
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
              >
                <SectionChip index="03" label="Add-ons" />
              </motion.div>

              <h2 className="type-h2 text-hs-indigo">
                <BlurWordReveal
                  segments={[
                    { text: 'Treat yourself to', className: 'text-hs-indigo' },
                    { text: 'a little extra.', className: 'text-hs-rose-dark' },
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
                Pair any quick add-on with your braids, wig install, haircut, or treatment. Tap
                one to prefill your booking or mention it at reception.
              </motion.p>
            </div>

            {/* Right Add-on List (flex 1.7, exact 2-col grid gap-x 40px, border-t, 6 Service Rows) */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1, delay: 0.1, ease: EASE_OUT_EXPO }}
              className="grid w-full grid-cols-1 gap-x-10 gap-y-0 border-t border-hs-border tablet:grid-cols-2 desktop:flex-[1.7]"
            >
              {ADD_ON_ITEMS.map((addon) => (
                <Link
                  key={addon.id}
                  to={`/services?service=${addon.id}#booking`}
                  className="group flex w-full items-start justify-between gap-6 border-b border-hs-border py-[22px] transition-colors"
                >
                  <div className="flex-1 space-y-1.5">
                    <h3 className="type-h4 text-hs-indigo transition-colors group-hover:text-hs-rose-dark">
                      {addon.name}
                    </h3>
                    <p className="type-meta text-hs-muted">{addon.detail}</p>
                  </div>

                  <div className="flex shrink-0 flex-col items-end gap-1.5 text-right">
                    <span className="hs-tabular type-price whitespace-nowrap text-hs-indigo">
                      {addon.priceLabel}
                    </span>
                    <span className="hs-tabular type-chip whitespace-nowrap text-hs-muted">
                      {addon.duration}
                    </span>
                  </div>
                </Link>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* 04 YOUR VISIT — Exact Scissor pinned scroll-driven rise-up sequence */}
      <YourVisitSection sectionIndex="04" />

      {/* 05 FAQ */}
      <FaqSection sectionIndex="05" surface="base" />

      {/* 06 BOOKING */}
      <BookingSection sectionIndex="06" surface="base" />
    </>
  );
}
export default ServicesPage;
