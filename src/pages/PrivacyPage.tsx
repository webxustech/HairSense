import { PRIVACY_SECTIONS } from '../data/pages';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import { Button } from '../components/ui/Button';
import { SectionChip } from '../components/ui/SectionChip';

export function PrivacyPage() {
  useDocumentTitle(
    'Privacy Policy | HAIRSENSE Unisex Salon Nigeria',
    'How HAIRSENSE protects client booking details across our Lagos, Abuja, and Ilorin branches.',
  );

  return (
    <>
      <section className="border-b border-hs-border bg-hs-surface-alt pb-14 pt-36 sm:pb-16 sm:pt-40">
        <div className="hs-inner space-y-6">
          <SectionChip index="01" label="Legal" />
          <h1 className="type-display text-hs-indigo">Privacy policy</h1>
          <p className="type-meta text-hs-muted">Last updated: December 2026</p>
        </div>
      </section>

      <section className="hs-band bg-hs-surface">
        <div className="hs-inner">
          <div className="max-w-[660px] space-y-12">
            {PRIVACY_SECTIONS.map((section) => (
              <article key={section.id} className="space-y-3.5">
                <h2 className="type-h3 text-hs-indigo">{section.heading}</h2>
                <div className="space-y-3">
                  {section.paragraphs.map((paragraph, idx) => (
                    <p key={idx} className="type-body text-hs-muted">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </article>
            ))}

            <div className="space-y-4 rounded-[4px] border border-hs-border bg-hs-surface-alt p-6 sm:p-8">
              <h3 className="type-h4 text-hs-indigo">Still have questions?</h3>
              <p className="type-body text-hs-muted">
                Reach out to our team anytime if you want clarity on how we handle your booking
                details across Lagos, Abuja, or Ilorin.
              </p>
              <Button to="/contact" variant="indigo" size="sm" showArrow>
                Contact the salon
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
export default PrivacyPage;
