import { WHY_HAIRSENSE_CARDS } from '../../data/home';
import { Button } from '../ui/Button';
import { SectionHeader } from '../ui/SectionHeader';
import { TagPill } from '../ui/TagPill';

const STICKY_TOP_OFFSETS = [
  'tablet:top-[124px]',
  'tablet:top-[152px]',
  'tablet:top-[180px]',
  'tablet:top-[208px]',
];

/**
 * Exact mirror of Scissor's "Why Scissor" section across all 3 breakpoints:
 * - Mobile (<810px): gap 16px, non-sticky stacked cards, 240px top photo
 * - Tablet (810-1199px): gap 32px, sticky horizontal cards (height 440px)
 * - Desktop (>=1200px): gap 32px, sticky horizontal cards (height 480px)
 */
export function WhyHairSenseSection() {
  return (
    <section className="on-dark hs-band-major bg-hs-indigo-950 text-hs-surface">
      <div className="hs-outer space-y-12 tablet:space-y-14 desktop:space-y-[72px]">
        <SectionHeader
          index="04"
          eyebrow="Why HAIRSENSE"
          title="Four reasons clients"
          titleAccent="keep coming back."
          description="People visit once for a fresh style and turn us into their regular spot. Here is what sets our chairs apart across Lagos, Abuja, and Ilorin."
          tone="on-dark"
          action={
            <Button to="/about" variant="light" showArrow>
              Read our story
            </Button>
          }
        />

        {/* 4 Sticky Stacking Full-Width Horizontal Cards */}
        <div className="flex flex-col gap-4 tablet:gap-8">
          {WHY_HAIRSENSE_CARDS.map((card, idx) => (
            <article
              key={card.id}
              className={`flex w-full flex-col overflow-hidden rounded-[4px] border border-white/12 bg-hs-indigo p-3 shadow-[0_-12px_36px_rgba(28,23,56,0.45)] tablet:sticky tablet:h-[440px] tablet:flex-row tablet:items-center tablet:gap-8 tablet:p-4 desktop:h-[480px] desktop:gap-10 ${
                STICKY_TOP_OFFSETS[idx] ?? 'tablet:top-[124px]'
              }`}
              style={{ zIndex: idx + 1 }}
            >
              {/* Photo (order-1 on mobile, right side flex 1.15 on tablet & desktop) */}
              <div className="order-1 h-[240px] w-full shrink-0 overflow-hidden rounded-[2px] bg-hs-indigo-800 tablet:order-2 tablet:h-full tablet:flex-[1.15]">
                <img
                  src={card.image}
                  alt={card.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Left Content Column (flex 1, space-between top counter & bottom copy/tags) */}
              <div className="order-2 flex w-full flex-col justify-between gap-10 px-2 pb-3 pt-6 tablet:order-1 tablet:h-full tablet:flex-1 tablet:py-6 tablet:pl-6 tablet:pr-2">
                <span className="hs-tabular type-chip text-hs-rose-soft">
                  {card.counter}
                </span>

                <div className="space-y-7">
                  <div className="space-y-4">
                    <h3 className="type-h3-lg text-white">{card.title}</h3>
                    <p className="type-body max-w-[420px] text-hs-muted-light">
                      {card.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {card.tags.map((tag) => (
                      <TagPill key={tag} label={tag} tone="on-dark" />
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
