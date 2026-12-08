import { motion, useReducedMotion } from 'motion/react';
import { ABOUT_DATA } from '../data/pages';
import { EASE_OUT_EXPO } from '../lib/motion';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import { ScrollRevealText } from '../components/motion/ScrollRevealText';
import { StylistsGridSection } from '../components/sections/StylistsGridSection';
import { BlurWordReveal } from '../components/ui/BlurWordReveal';
import { MediaFrame } from '../components/ui/MediaFrame';
import { PageHero } from '../components/ui/PageHero';
import { SectionChip } from '../components/ui/SectionChip';
import { SectionHeader } from '../components/ui/SectionHeader';

export function AboutPage() {
  const shouldReduceMotion = useReducedMotion();

  useDocumentTitle(
    'About HAIRSENSE | Nigerian Unisex Salon in Lagos, Abuja & Ilorin',
    'Meet the clean, welcoming Nigerian unisex salon bringing braids, wigs, sharp fades, nails, and bridal glam together in Lagos, Abuja, and Ilorin.',
  );

  return (
    <>
      <PageHero
        index="01"
        eyebrow="About HAIRSENSE"
        title="A clean salon built for"
        titleAccent="every Nigerian style."
        intro="Braids, wigs, sharp fades, nails, and bridal glam under one calm roof in Lagos, Abuja, and Ilorin. Warm staff, spotless tools, and fair Naira prices."
        image={ABOUT_DATA.heroImage}
        imageAlt={ABOUT_DATA.heroAlt}
      />

      {/* 02 OUR STORY — Exact Scissor 48px desktop ScrollRevealText + animated founder row */}
      <section className="hs-band-major bg-hs-surface">
        <div className="hs-inner space-y-12 lg:space-y-16">
          <div className="space-y-8">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
            >
              <SectionChip index="02" label="Our story" />
            </motion.div>
            <ScrollRevealText
              as="h2"
              text={ABOUT_DATA.storyStatement}
              highlights={ABOUT_DATA.storyHighlights}
              className="max-w-[1040px] desktop:!text-[48px] desktop:!leading-[1.15]"
            />
          </div>

          <div className="grid grid-cols-1 items-start gap-10 border-t border-hs-border pt-10 desktop:grid-cols-[0.9fr_1.1fr] desktop:gap-16">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1, ease: EASE_OUT_EXPO }}
            >
              <MediaFrame
                src={ABOUT_DATA.founderImage}
                alt={ABOUT_DATA.founderAlt}
                aspectClassName="aspect-[4/5]"
                className="rounded-[2px]"
              />
            </motion.div>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1, delay: 0.12, ease: EASE_OUT_EXPO }}
              className="space-y-8 lg:pt-4"
            >
              <div className="max-w-[600px] space-y-5">
                {ABOUT_DATA.paragraphs.map((paragraph, idx) => (
                  <p key={idx} className="type-lead text-hs-muted">
                    {paragraph}
                  </p>
                ))}
              </div>

              <blockquote className="space-y-3 border-l-2 border-hs-rose pl-6">
                <p className="type-h3 text-hs-indigo">“{ABOUT_DATA.founderQuote}”</p>
                <footer className="type-chip text-hs-rose-dark">
                  {ABOUT_DATA.founderName}
                </footer>
              </blockquote>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 03 WHAT WE STAND FOR — Exact Scissor Values section (tonal alt surface, 1.6:1 Heading Row, 2x2 unboxed top-ruled Value columns) */}
      <section aria-label="Our values" className="hs-band-major bg-hs-surface-alt">
        <div className="hs-outer flex flex-col gap-12 tablet:gap-16 desktop:gap-20">
          {/* Heading Row: stacked gap-6 <1200px; horizontal flex 1.6 : 1 gap-14 >=1200px */}
          <div className="flex flex-col items-start gap-6 desktop:flex-row desktop:items-end desktop:gap-14">
            <div className="flex w-full flex-col items-start gap-6 desktop:flex-[1.6]">
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
              >
                <SectionChip index="03" label="What we stand for" />
              </motion.div>

              <h2 className="type-h2 text-hs-indigo">
                <BlurWordReveal
                  segments={[
                    { text: 'Four promises,', className: 'text-hs-indigo' },
                    { text: 'every single visit.', className: 'text-hs-rose-dark' },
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
              transition={{ duration: 1, delay: 0.15, ease: EASE_OUT_EXPO }}
              className="type-lead w-full max-w-[520px] text-hs-muted desktop:max-w-none desktop:flex-1"
            >
              How we run every chair, wash basin, and home-service booking at HAIRSENSE.
            </motion.p>
          </div>

          {/* Values Grid: 1-col mobile (gap 40px), 2x2 tablet (gap 48px 40px), 2x2 desktop (gap 64px) */}
          <div className="grid w-full grid-cols-1 gap-10 tablet:grid-cols-2 tablet:gap-x-10 tablet:gap-y-12 desktop:gap-16">
            {ABOUT_DATA.promises.map((promise, idx) => (
              <motion.article
                key={promise.index}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{
                  duration: 1,
                  delay: idx % 2 === 1 ? 0.1 : 0,
                  ease: EASE_OUT_EXPO,
                }}
                className="flex flex-col items-start gap-7 border-t border-hs-indigo pt-7"
              >
                <span className="hs-tabular type-h3-lg text-hs-rose-dark">
                  {promise.index}
                </span>
                <div className="flex w-full flex-col items-start gap-3">
                  <h3 className="type-h4 text-hs-indigo">{promise.title}</h3>
                  <p className="type-body max-w-[440px] text-hs-muted">
                    {promise.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 04 STUDIO GALLERY */}
      <section className="hs-band-major bg-hs-surface">
        <div className="hs-inner space-y-12 lg:space-y-14">
          <SectionHeader
            index="04"
            eyebrow="The space"
            title="Built for comfort"
            titleAccent="and calm."
            description="Steady AC, bright mirrors, clean stations, and relaxed seating across our Lagos, Abuja, and Ilorin branches."
          />

          <div className="grid grid-cols-1 gap-6 tablet:grid-cols-12">
            <figure className="space-y-2.5 tablet:col-span-7">
              <MediaFrame
                src={ABOUT_DATA.studioGallery[0].image}
                alt={ABOUT_DATA.studioGallery[0].alt}
                aspectClassName="aspect-[16/10]"
                className="rounded-[2px]"
              />
              <figcaption className="type-meta text-hs-muted">
                {ABOUT_DATA.studioGallery[0].caption}
              </figcaption>
            </figure>

            <figure className="space-y-2.5 tablet:col-span-5">
              <MediaFrame
                src={ABOUT_DATA.studioGallery[1].image}
                alt={ABOUT_DATA.studioGallery[1].alt}
                aspectClassName="aspect-[4/3.6]"
                className="rounded-[2px]"
              />
              <figcaption className="type-meta text-hs-muted">
                {ABOUT_DATA.studioGallery[1].caption}
              </figcaption>
            </figure>

            {ABOUT_DATA.studioGallery.slice(2).map((item) => (
              <figure key={item.image} className="space-y-2.5 tablet:col-span-4">
                <MediaFrame
                  src={item.image}
                  alt={item.alt}
                  aspectClassName="aspect-[4/3]"
                  className="rounded-[2px]"
                />
                <figcaption className="type-meta text-hs-muted">{item.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 05 TEAM — Exact Scissor staggered 2-column portrait grid with sticky left heading */}
      <StylistsGridSection sectionIndex="05" surface="alt" staggered />
    </>
  );
}
export default AboutPage;
