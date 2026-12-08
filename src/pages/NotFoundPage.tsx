import { PAGE_HERO_IMAGES } from '../data/pages';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import { Button } from '../components/ui/Button';
import { PageHero } from '../components/ui/PageHero';

export function NotFoundPage() {
  useDocumentTitle(
    'Page Not Found | HAIRSENSE Unisex Salon Nigeria',
    'This chair is empty. Head back home or browse our full Naira service menu.',
  );

  return (
    <div className="pb-6">
      <PageHero
        index="404"
        eyebrow="Page not found"
        title="This chair"
        titleAccent="is empty."
        intro="Looks like the page you tried to open has moved. Let us take you back to the salon floor or straight to our service menu."
        image={PAGE_HERO_IMAGES.notFound.image}
        imageAlt={PAGE_HERO_IMAGES.notFound.alt}
        minHeightClassName="min-h-[82vh]"
        action={
          <div className="flex flex-wrap gap-3">
            <Button to="/" variant="primary" showArrow>
              Back to home
            </Button>
            <Button to="/services" variant="glass" showArrow>
              See services &amp; prices
            </Button>
          </div>
        }
      />
    </div>
  );
}
export default NotFoundPage;
