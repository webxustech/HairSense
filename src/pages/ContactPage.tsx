import { Clock, MapPin, Phone } from 'lucide-react';
import { BRANCHES } from '../data/brand';
import { PAGE_HERO_IMAGES } from '../data/pages';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import { BookingSection } from '../components/sections/BookingSection';
import { Button } from '../components/ui/Button';
import { PageHero } from '../components/ui/PageHero';
import { SectionHeader } from '../components/ui/SectionHeader';

export function ContactPage() {
  useDocumentTitle(
    'Contact & Book | HAIRSENSE Unisex Salon Nigeria',
    'Book your hair, grooming, nails, or bridal appointment at HAIRSENSE in Lagos (Lekki Phase 1), Abuja (Wuse II), or Ilorin (GRA). Open Tue to Sun, 9 am to 8 pm.',
  );

  return (
    <>
      <PageHero
        index="01"
        eyebrow="Contact & booking"
        title="Come sit down"
        titleAccent="and glow up."
        intro="Book online, ask about home service, or call our Lagos, Abuja, or Ilorin front desk directly. We confirm every slot within the hour."
        image={PAGE_HERO_IMAGES.contact.image}
        imageAlt={PAGE_HERO_IMAGES.contact.alt}
      />

      {/* 02 BOOKING */}
      <BookingSection sectionIndex="02" surface="base" />

      {/* 03 VISIT OUR 3 NIGERIA STUDIOS */}
      <section className="hs-band-major bg-hs-surface-alt">
        <div className="hs-inner space-y-12">
          <SectionHeader
            index="03"
            eyebrow="Visit our branches"
            title="Find us in"
            titleAccent="Lagos, Abuja, or Ilorin."
            description="Three clean, cool, welcoming unisex branches sharing one clear Naira menu and warm service."
          />

          <div className="grid grid-cols-1 gap-6 tablet:grid-cols-3">
            {BRANCHES.map((branch, idx) => (
              <article
                key={branch.id}
                className="flex flex-col justify-between gap-8 rounded-[4px] border border-hs-border bg-hs-surface-pure p-6 sm:p-7"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="hs-tabular type-chip text-hs-rose-dark">
                      0{idx + 1} · {branch.district}
                    </span>
                    {branch.isFlagship && (
                      <span className="rounded-[2px] bg-hs-indigo px-2 py-0.5 text-[11px] font-medium text-hs-surface">
                        Flagship
                      </span>
                    )}
                  </div>

                  <h3 className="type-h3 text-hs-indigo">{branch.city} Branch</h3>

                  <ul className="space-y-3 border-t border-hs-border pt-4">
                    <li className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-hs-rose-dark" aria-hidden="true" />
                      <span className="type-meta text-hs-indigo">{branch.address}</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Clock className="mt-0.5 h-4 w-4 shrink-0 text-hs-rose-dark" aria-hidden="true" />
                      <span className="type-meta text-hs-muted">{branch.hours}</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Phone className="mt-0.5 h-4 w-4 shrink-0 text-hs-rose-dark" aria-hidden="true" />
                      <a
                        href={branch.phoneHref}
                        className="type-meta text-hs-indigo transition-colors hover:text-hs-rose-dark"
                      >
                        {branch.phone}
                      </a>
                    </li>
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2.5 pt-2">
                  <Button
                    to={`/contact?branch=${branch.id}#booking`}
                    variant="indigo"
                    size="sm"
                    showArrow
                  >
                    Book {branch.city}
                  </Button>
                  <Button href={branch.mapUrl} external variant="outline" size="sm" showArrow>
                    Get directions
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
export default ContactPage;
