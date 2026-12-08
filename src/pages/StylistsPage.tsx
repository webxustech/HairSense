import { motion, useReducedMotion } from 'motion/react';
import { PAGE_HERO_IMAGES } from '../data/pages';
import { STYLISTS } from '../data/stylists';
import { EASE_OUT_EXPO } from '../lib/motion';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import { BookingSection } from '../components/sections/BookingSection';
import { ClientReviewsSection } from '../components/sections/ClientReviewsSection';
import { Button } from '../components/ui/Button';
import { PageHero } from '../components/ui/PageHero';
import { SectionChip } from '../components/ui/SectionChip';
import { StylistCard } from '../components/ui/StylistCard';

export function StylistsPage() {
  const shouldReduceMotion = useReducedMotion();

  useDocumentTitle(
    'Meet Our Stylists | HAIRSENSE Unisex Salon Nigeria',
    'Meet our wig stylists, natural hair and loc pros, colour specialists, and senior barbers across Lagos, Abuja, and Ilorin.',
  );

  return (
    <>
      {/* 01 PAGE HERO — Exact Scissor 100vh framed hero with 80/64/44px stacked title & glass intro card */}
      <PageHero
        index="01"
        eyebrow="Stylists"
        title="Good hands behind"
        titleAccent="every chair."
        intro="Wig specialists, barbers, colour pros, and natural hair experts sharing one friendly floor. Pick a stylist to see their recent work and book your slot."
        image={PAGE_HERO_IMAGES.stylists.image}
        imageAlt={PAGE_HERO_IMAGES.stylists.alt}
        action={
          <Button to="/stylists#booking" variant="light" showArrow>
            Book your chair
          </Button>
        }
      />

      {/* 02 ALL STYLISTS — Exact Scissor padding (80 / 100 / 120-140), single editorial Heading Row, 4-col Desktop / 2-col Tablet / 1-col Mobile */}
      <section
        aria-label="All stylists"
        className="bg-hs-surface py-20 tablet:py-[100px] desktop:pb-[140px] desktop:pt-[120px]"
      >
        <div className="hs-outer flex flex-col gap-10 tablet:gap-14">
          {/* Heading Row: Chip [02 The team] + right lead copy, y:16 -> 0 0.8s */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
            className="flex flex-col items-start justify-between gap-4 tablet:flex-row tablet:flex-wrap tablet:items-end"
          >
            <SectionChip index="02" label="The team" />
            <p className="type-lead text-hs-muted">
              Tap any stylist to see their work, branches, and direct booking.
            </p>
          </motion.div>

          {/* Stylist Grid: 1-col mobile (gap 40px), 2-col tablet (gap 56x24), 4-col desktop (gap 56x24), y:40 -> 0 delay 0.05s */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1, delay: 0.05, ease: EASE_OUT_EXPO }}
            className="grid w-full grid-cols-1 gap-10 tablet:grid-cols-2 tablet:gap-x-6 tablet:gap-y-14 desktop:grid-cols-4"
          >
            {STYLISTS.map((stylist) => (
              <StylistCard key={stylist.slug} stylist={stylist} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* 03 CLIENT REVIEWS — Exact Scissor light surface (#f8f7fa) */}
      <ClientReviewsSection sectionIndex="03" surface="base" />

      {/* 04 BOOKING */}
      <BookingSection sectionIndex="04" surface="base" />
    </>
  );
}
export default StylistsPage;
