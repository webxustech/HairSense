import { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Star } from 'lucide-react';
import { BRAND } from '../data/brand';
import {
  EXPANDING_PANELS,
  HERO_FEATURE_CARD,
  HERO_SLIDES,
  SERVICE_TICKER_ITEMS,
  STUDIO_STATEMENT,
} from '../data/home';
import { EASE_OUT_EXPO } from '../lib/motion';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import { ExpandingPanels } from '../components/motion/ExpandingPanels';
import { HeroSlideshow } from '../components/motion/HeroSlideshow';
import { MarqueeTicker } from '../components/motion/MarqueeTicker';
import { ScrollRevealText } from '../components/motion/ScrollRevealText';
import { ServicesMenuSection } from '../components/sections/ServicesMenuSection';
import { BlurWordReveal } from '../components/ui/BlurWordReveal';
import { Button } from '../components/ui/Button';
import { SectionChip } from '../components/ui/SectionChip';

// Lazy-load below-the-fold sections so initial / bundle stays lean and interactive faster
const WhyHairSenseSection = lazy(() =>
  import('../components/sections/WhyHairSenseSection').then((m) => ({
    default: m.WhyHairSenseSection,
  })),
);
const TransformationsSection = lazy(() =>
  import('../components/sections/TransformationsSection').then((m) => ({
    default: m.TransformationsSection,
  })),
);
const StylistsGridSection = lazy(() =>
  import('../components/sections/StylistsGridSection').then((m) => ({
    default: m.StylistsGridSection,
  })),
);
const YourVisitSection = lazy(() =>
  import('../components/sections/YourVisitSection').then((m) => ({
    default: m.YourVisitSection,
  })),
);
const ClientReviewsSection = lazy(() =>
  import('../components/sections/ClientReviewsSection').then((m) => ({
    default: m.ClientReviewsSection,
  })),
);
const LookbookSection = lazy(() =>
  import('../components/sections/LookbookSection').then((m) => ({
    default: m.LookbookSection,
  })),
);
const FaqSection = lazy(() =>
  import('../components/sections/FaqSection').then((m) => ({
    default: m.FaqSection,
  })),
);
const BookingSection = lazy(() =>
  import('../components/sections/BookingSection').then((m) => ({
    default: m.BookingSection,
  })),
);

export function HomePage() {
  const shouldReduceMotion = useReducedMotion();

  useDocumentTitle(
    'HAIRSENSE | Modern Unisex Salon for Braids, Wigs, Fades & Spa in Nigeria',
    'Book knotless braids, wig installs, sharp men haircuts, hair treatments, nails, bridal makeup, and spa care in Lagos, Abuja, and Ilorin.',
  );

  const tickerNodes = SERVICE_TICKER_ITEMS.map((label) => (
    <span key={label} className="type-h3 text-white">
      {label}
    </span>
  ));

  return (
    <>
      {/* 01 HERO — Mobile (<810px): extends past viewport bottom so only Hero image card shows on reload (no Service Ticker) */}
      <section className="hs-hero-viewport flex w-full flex-col bg-hs-surface p-2 tablet:p-4">
        <div className="on-dark hs-hero-frame-pad relative flex w-full flex-1 flex-col items-center justify-between overflow-hidden rounded-[4px] bg-hs-indigo-950">
          <HeroSlideshow slides={HERO_SLIDES} />

          {/* Exact Scissor Phone Shade: solid dark indigo @ 0.45 opacity on mobile (<810px) */}
          <div
            className="pointer-events-none absolute inset-0 bg-hs-indigo-950/45 tablet:hidden"
            aria-hidden="true"
          />

          {/* Top Content Container (max-w-1224, Content max-w-660) — Exact Scissor Hero Mount Choreography */}
          <div className="relative z-10 w-full max-w-[1224px]">
            <div className="flex max-w-[660px] flex-col items-start gap-5 tablet:gap-8 desktop:gap-10">
              {/* Chip: y:16 -> 0, delay 0.1s, duration 0.9s */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0.001, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.1, ease: EASE_OUT_EXPO }}
              >
                <SectionChip
                  index="01"
                  label="Unisex salon · Lagos, Abuja & Ilorin"
                  tone="on-photo"
                />
              </motion.div>

              <div className="space-y-3.5 tablet:space-y-5">
                {/* Exact Scissor Home Hero H1: word-by-word blur(10px) + y:50 -> 0, startDelay 0.2s, stagger 0.08s, duration 1.0s */}
                <h1 className="type-display text-white">
                  <BlurWordReveal
                    segments={[
                      { text: 'Good hair,', lineBreakAfter: true },
                      { text: 'zero stress.', className: 'text-hs-rose-soft' },
                    ]}
                    trigger="mount"
                    blurPx={10}
                    yOffset={50}
                    startDelay={0.2}
                    stagger={0.08}
                    duration={1}
                  />
                </h1>

                {/* Intro paragraph: y:24 -> 0, delay 0.55s, duration 0.9s */}
                <motion.p
                  initial={shouldReduceMotion ? false : { opacity: 0.001, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, delay: 0.55, ease: EASE_OUT_EXPO }}
                  className="type-lead max-w-[460px] !text-[15px] !leading-[1.48] text-white/88 tablet:!text-[17px] tablet:!leading-[1.55] desktop:!text-[18px]"
                >
                  Neat braids, natural wig installs, sharp fades, nails, and bridal glam under
                  one clean roof. Walk in ready, step out glowing.
                </motion.p>
              </div>

              {/* Buttons row: stacked on 2 lines on mobile (<810px), side-by-side on tablet/desktop */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0.001, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.7, ease: EASE_OUT_EXPO }}
                className="flex flex-col items-start gap-2.5 tablet:flex-row tablet:flex-wrap tablet:items-center tablet:gap-3"
              >
                <Button
                  to="/#booking"
                  variant="light"
                  showArrow
                  className="!h-11 !px-4 !text-[14px] tablet:!h-12 tablet:!px-5.5 tablet:!text-[16px]"
                >
                  Book your chair
                </Button>
                <Button
                  to="/services"
                  variant="glass"
                  showArrow
                  className="!h-11 !px-4 !text-[14px] tablet:!h-12 tablet:!px-5.5 tablet:!text-[16px]"
                >
                  See services &amp; prices
                </Button>
              </motion.div>
            </div>
          </div>

          {/* Bottom Row — Feature Card: left-aligned on mobile & desktop, right-aligned on tablet */}
          <div className="relative z-10 mt-4 flex w-full max-w-[1224px] items-end justify-start tablet:mt-8 tablet:justify-end desktop:justify-start">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0.001, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.9, ease: EASE_OUT_EXPO }}
              className="w-full max-w-[390px]"
            >
              <Link
                to={`/?service=${HERO_FEATURE_CARD.serviceId}#booking`}
                className="group flex items-center gap-3.5 rounded-[2px] border border-[rgba(248,247,250,0.26)] bg-[rgba(248,247,250,0.20)] p-2.5 text-white backdrop-blur-md shadow-[0_12px_32px_rgba(28,23,56,0.22)] transition-colors hover:bg-[rgba(248,247,250,0.28)] tablet:gap-4 tablet:p-3"
              >
                <img
                  src={HERO_FEATURE_CARD.image}
                  alt={HERO_FEATURE_CARD.imageAlt}
                  width={96}
                  height={96}
                  loading="eager"
                  decoding="async"
                  className="h-[64px] w-[64px] shrink-0 rounded-[2px] object-cover tablet:h-[96px] tablet:w-[96px]"
                />
                <div className="min-w-0 flex-1 space-y-0.5 tablet:space-y-1">
                  <p className="type-chip !text-[12px] text-white/80 tablet:!text-[13px]">
                    {HERO_FEATURE_CARD.eyebrow}
                  </p>
                  <h2 className="type-h4 !text-[18px] leading-tight text-white tablet:!text-[24px]">
                    {HERO_FEATURE_CARD.title}
                  </h2>
                  <p className="hs-tabular type-meta !text-[13px] text-white/85 tablet:!text-[14px]">
                    {HERO_FEATURE_CARD.meta}
                  </p>
                </div>
                <span
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[2px] bg-white/15 text-white transition-colors group-hover:bg-hs-rose tablet:h-9 tablet:w-9"
                  aria-hidden="true"
                >
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SERVICE TICKER — Mobile: 16px py, Tablet/Desktop: 22px py */}
      <div className="w-full bg-hs-rose py-4 text-white tablet:py-[22px]">
        <MarqueeTicker
          items={tickerNodes}
          durationSeconds={32}
          dividerClassName="text-white/75"
        />
      </div>

      {/* 02 STUDIO INTRO — Mobile & Tablet (<1200px): stacked column gap 40px; Desktop (>=1200px): side-by-side flex 2.2 : 1 gap 80px */}
      <section className="hs-band-major bg-hs-surface">
        <div className="hs-outer space-y-12 tablet:space-y-14 desktop:space-y-20">
          <div className="flex flex-col items-start gap-10 desktop:flex-row desktop:items-end desktop:gap-20">
            {/* Left Statement Group (flex: 2.2 on desktop) */}
            <div className="w-full space-y-8 desktop:flex-[2.2]">
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
              >
                <SectionChip index="02" label="The salon" />
              </motion.div>
              <ScrollRevealText
                as="h2"
                text={STUDIO_STATEMENT.text}
                highlights={STUDIO_STATEMENT.highlights}
              />
            </div>

            {/* Right Proof Group (flex: 1 on desktop): y:24 -> 0, delay 0.1s, duration 0.9s */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.9, delay: 0.1, ease: EASE_OUT_EXPO }}
              className="flex w-full max-w-[520px] flex-col items-start gap-7 desktop:max-w-none desktop:flex-1"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-1 text-hs-rose" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="hs-tabular text-[14px] font-medium text-hs-indigo">
                  {BRAND.ratingLabel}
                </p>
              </div>

              <p className="type-body text-hs-muted">{STUDIO_STATEMENT.copy}</p>

              <Button to="/#booking" variant="outline" showArrow>
                Book a free consultation
              </Button>
            </motion.div>
          </div>

          <ExpandingPanels panels={EXPANDING_PANELS} />
        </div>
      </section>

      {/* 03 SERVICES MENU */}
      <ServicesMenuSection sectionIndex="03" defaultOpenId="braids" surface="alt" />

      {/* 04–11 BELOW-THE-FOLD SECTIONS (code-split to keep initial / JS parse lean) */}
      <Suspense fallback={<div className="min-h-[800px] bg-hs-indigo-950" aria-hidden="true" />}>
        {/* 04 WHY HAIRSENSE (Dark Indigo — 4 Full-Width Sticky Stacking Horizontal Cards) */}
        <WhyHairSenseSection />

        {/* 05 TRANSFORMATIONS (Underline Tab Bar + Before/After Slider + Editorial Case Details) */}
        <TransformationsSection />

        {/* 06 MEET THE STYLISTS (Sticky Left Heading Column + Staggered 2-Col Right) */}
        <StylistsGridSection sectionIndex="06" surface="alt" staggered />

        {/* 07 YOUR VISIT (Dark Indigo — Pinned 4-Column Horizontal Timeline) */}
        <YourVisitSection />

        {/* 08 CLIENT REVIEWS (Quote Column w/ Square Thumbnails + Portrait + Review Ticker) */}
        <ClientReviewsSection sectionIndex="08" surface="base" />

        {/* 09 LOOKBOOK (Scroll-Driven Curved Archive + 72-Tick Ruler) */}
        <LookbookSection />

        {/* 10 FAQ */}
        <FaqSection sectionIndex="10" surface="base" />

        {/* 11 BOOKING (Equal 50/50 Split w/ 2x2 Studio Details Grid) */}
        <BookingSection sectionIndex="11" surface="alt" />
      </Suspense>
    </>
  );
}
