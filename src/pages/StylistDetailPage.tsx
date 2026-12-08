import { useParams } from 'react-router-dom';
import { getBranchById } from '../data/brand';
import { getStylistBySlug, STYLISTS } from '../data/stylists';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import { BookingSection } from '../components/sections/BookingSection';
import { Button } from '../components/ui/Button';
import { MediaFrame } from '../components/ui/MediaFrame';
import { PageHero } from '../components/ui/PageHero';
import { SectionChip } from '../components/ui/SectionChip';
import { SectionHeader } from '../components/ui/SectionHeader';
import { StylistCard } from '../components/ui/StylistCard';
import { NotFoundPage } from './NotFoundPage';

export function StylistDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const stylist = getStylistBySlug(slug);

  useDocumentTitle(
    stylist
      ? `${stylist.name} | Stylist at HAIRSENSE`
      : 'Stylist Not Found | HAIRSENSE',
    stylist?.shortIntro,
  );

  if (!stylist) {
    return <NotFoundPage />;
  }

  const otherStylists = STYLISTS.filter((item) => item.slug !== stylist.slug);
  const branchNames = stylist.branches
    .map((branchId) => getBranchById(branchId).city)
    .join(', ');

  return (
    <>
      <PageHero
        index="01"
        eyebrow={stylist.role}
        title={stylist.firstName}
        titleAccent={stylist.name.replace(`${stylist.firstName} `, '')}
        intro={stylist.shortIntro}
        image={stylist.portrait}
        imageAlt={stylist.portraitAlt}
        action={
          <Button
            to={`/stylists/${stylist.slug}?stylist=${stylist.slug}#booking`}
            variant="primary"
            showArrow
            className="w-full sm:w-fit"
          >
            Book with {stylist.firstName}
          </Button>
        }
      />

      {/* 02 PROFILE & DETAILS CARD */}
      <section className="hs-band-major bg-hs-surface">
        <div className="hs-inner">
          <div className="grid grid-cols-1 gap-10 desktop:grid-cols-[1.15fr_0.85fr] desktop:gap-16">
            <div className="space-y-6">
              <SectionChip index="02" label="Profile" />
              <p className="type-statement text-hs-indigo">{stylist.fullBio}</p>
            </div>

            <aside className="rounded-[4px] border border-hs-border bg-hs-surface-alt p-6 sm:p-8">
              <dl className="divide-y divide-hs-border">
                <div className="flex items-center justify-between gap-4 py-4 first:pt-0">
                  <dt className="type-meta text-hs-muted">Role</dt>
                  <dd className="text-[15px] font-medium text-hs-indigo text-right">
                    {stylist.role}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-4">
                  <dt className="type-meta text-hs-muted">Specialty</dt>
                  <dd className="text-[15px] font-medium text-hs-indigo text-right">
                    {stylist.specialty}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-4">
                  <dt className="type-meta text-hs-muted">Experience</dt>
                  <dd className="hs-tabular text-[15px] font-medium text-hs-indigo">
                    {stylist.experience}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-4">
                  <dt className="type-meta text-hs-muted">Branches</dt>
                  <dd className="text-[15px] font-medium text-hs-indigo text-right">
                    {branchNames}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-wrap gap-3 border-t border-hs-border pt-6">
                <Button
                  to={`/stylists/${stylist.slug}?stylist=${stylist.slug}#booking`}
                  variant="indigo"
                  showArrow
                >
                  Book with {stylist.firstName}
                </Button>
                <Button href={stylist.instagramUrl} external variant="outline" showArrow>
                  Follow on Instagram
                </Button>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 03 RECENT WORK */}
      <section className="hs-band bg-hs-surface-alt">
        <div className="hs-inner space-y-10 lg:space-y-12">
          <SectionHeader
            index="03"
            eyebrow="Recent work"
            title="Fresh from"
            titleAccent="their chair."
            description={`Recent styles finished by ${stylist.name} on our salon floor.`}
          />

          <div className="grid grid-cols-1 gap-6 tablet:grid-cols-3">
            {stylist.recentWork.map((work) => (
              <figure key={work.image} className="space-y-3">
                <MediaFrame
                  src={work.image}
                  alt={work.alt}
                  aspectClassName="aspect-[4/5]"
                  className="rounded-[2px]"
                />
                <figcaption className="type-meta text-hs-muted">{work.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 04 MORE STYLISTS */}
      <section className="hs-band bg-hs-surface">
        <div className="hs-inner space-y-10 lg:space-y-12">
          <SectionHeader
            index="04"
            eyebrow="More stylists"
            title="Meet the rest"
            titleAccent="of the team."
          />

          <div className="grid grid-cols-1 gap-8 tablet:grid-cols-3">
            {otherStylists.map((member) => (
              <StylistCard key={member.slug} stylist={member} />
            ))}
          </div>
        </div>
      </section>

      {/* 05 BOOKING (Pre-selected for this stylist) */}
      <BookingSection
        sectionIndex="05"
        surface="alt"
        defaultStylistSlug={stylist.slug}
      />
    </>
  );
}
export default StylistDetailPage;
