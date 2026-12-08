import { Link } from 'react-router-dom';
import { BRANCHES, BRAND, FOOTER_EXPLORE_LINKS } from '../../data/brand';
import { Button } from '../ui/Button';
import { Logo } from '../ui/Logo';

export function Footer() {
  return (
    <footer className="on-dark bg-hs-indigo-950 text-hs-surface">
      <div className="hs-outer pb-6 pt-16 tablet:pt-[72px] desktop:pb-8 desktop:pt-24">
        {/* Closing CTA Row mirroring Scissor */}
        <div className="flex flex-col items-start justify-between gap-8 pb-12 tablet:flex-row tablet:items-end tablet:gap-14 desktop:pb-16">
          <div className="space-y-3">
            <p className="type-chip text-hs-rose-soft">{BRAND.locationSummary}</p>
            <h2 className="type-h2 text-white">
              Ready for your
              <br />
              fresh glow-up?
            </h2>
          </div>
          <Button to="/#booking" variant="primary" showArrow>
            Book your chair
          </Button>
        </div>

        {/* Hairline Divider */}
        <div className="h-[1px] w-full bg-white/14" aria-hidden="true" />

        {/* 4-Column Footer Grid: 1-col Mobile -> 2x2 Tablet (810px) -> 4-col Desktop (1200px) */}
        <div className="grid grid-cols-1 gap-10 py-12 tablet:grid-cols-2 tablet:gap-x-12 tablet:gap-y-10 desktop:grid-cols-4 desktop:py-16">
          {/* Column 1: About */}
          <div className="space-y-4">
            <Link to="/" aria-label="HAIRSENSE Home">
              <Logo tone="light" />
            </Link>
            <p className="type-meta max-w-[260px] text-hs-muted-light">
              {BRAND.tagline}
            </p>
          </div>

          {/* Column 2: Explore */}
          <div className="space-y-4">
            <h3 className="type-chip text-hs-rose-soft">Explore</h3>
            <ul className="space-y-2.5">
              {FOOTER_EXPLORE_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="type-meta text-hs-surface/85 transition-colors hover:text-hs-rose-soft"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Visit (3 Nigeria Branches) */}
          <div className="space-y-4">
            <h3 className="type-chip text-hs-rose-soft">Visit our studios</h3>
            <ul className="space-y-3">
              {BRANCHES.map((branch) => (
                <li key={branch.id} className="space-y-0.5">
                  <p className="text-[14px] font-medium text-white">{branch.label}</p>
                  <p className="type-meta text-hs-muted-light">{branch.address}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div className="space-y-4">
            <h3 className="type-chip text-hs-rose-soft">Contact</h3>
            <div className="space-y-2.5">
              <p className="type-meta text-hs-muted-light">Tue to Sun, 9 am to 8 pm WAT</p>
              <a
                href={BRANCHES[0].phoneHref}
                className="type-meta block text-hs-surface/90 transition-colors hover:text-hs-rose-soft"
              >
                {BRANCHES[0].phone} (Lagos Desk)
              </a>
              <a
                href={`mailto:${BRAND.email}`}
                className="type-meta block text-hs-surface/90 transition-colors hover:text-hs-rose-soft"
              >
                {BRAND.email}
              </a>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="type-meta inline-block pt-1 text-hs-rose-soft transition-colors hover:text-white"
              >
                Instagram ({BRAND.instagramHandle})
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/12 pt-6 sm:flex-row sm:items-center">
          <p className="type-meta text-hs-muted-light">{BRAND.copyright}</p>
          <div className="flex items-center gap-6">
            <Link
              to="/privacy"
              className="type-meta text-hs-muted-light transition-colors hover:text-white"
            >
              Privacy
            </Link>
            <Link
              to="/terms"
              className="type-meta text-hs-muted-light transition-colors hover:text-white"
            >
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
