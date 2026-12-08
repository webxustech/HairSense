import { Link } from 'react-router-dom';
import { MediaFrame } from './MediaFrame';
import type { Stylist } from '../../types/domain';

interface StylistCardProps {
  stylist: Stylist;
  className?: string;
}

/**
 * Exact 1:1 port of Scissor's `Stylist` card component (WikWdwVmC.C7wuACSy.mjs):
 * - Portrait (aspect 0.75/1, rounded 2px) with top-left Light Role Tag overlaid at p-4
 * - 20px (gap-5) vertical rhythm to Text Group (gap-1.5 / 6px):
 *   Name (type-h4, transitions to rose-dark on hover in 0.3s ease-out-expo) + Specialty (type-meta)
 */
export function StylistCard({ stylist, className = '' }: StylistCardProps) {
  return (
    <Link
      to={`/stylists/${stylist.slug}`}
      className={`group flex w-full flex-col items-start gap-5 no-underline ${className}`}
    >
      <div className="relative w-full overflow-clip rounded-[2px]">
        <MediaFrame
          src={stylist.portrait}
          alt={stylist.portraitAlt}
          aspectClassName="aspect-[3/4] w-full"
          className="rounded-[2px]"
          imgClassName="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
        />
        {/* Exact Scissor Tag Light pill overlaid top-left (16px inset, 8px 12px padding, 2px radius) */}
        <span className="pointer-events-none absolute left-4 top-4 z-10 inline-flex items-center rounded-[2px] bg-hs-surface px-3 py-2 type-chip text-hs-indigo">
          {stylist.role}
        </span>
      </div>

      <div className="flex w-full flex-col items-start gap-1.5">
        <h3 className="type-h4 text-hs-indigo transition-colors duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:text-hs-rose-dark">
          {stylist.name}
        </h3>
        <p className="type-meta text-hs-muted">{stylist.specialty}</p>
      </div>
    </Link>
  );
}
