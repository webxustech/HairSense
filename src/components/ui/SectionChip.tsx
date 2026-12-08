import type { SectionChipTone } from '../../types/domain';

interface SectionChipProps {
  index: string;
  label: string;
  tone?: SectionChipTone;
  className?: string;
}

/**
 * Mirrors Scissor's unified pill Chip component:
 * tinted/glass outer container holding a solid 2px-radius Number Box + label.
 */
export function SectionChip({
  index,
  label,
  tone = 'on-light',
  className = '',
}: SectionChipProps) {
  const wrapperClasses =
    tone === 'on-light'
      ? 'bg-hs-indigo/8 border-hs-indigo/12 text-hs-indigo'
      : tone === 'on-dark'
        ? 'bg-[rgba(248,247,250,0.12)] border-[rgba(248,247,250,0.14)] text-hs-surface backdrop-blur-md'
        : 'bg-[rgba(248,247,250,0.14)] border-[rgba(248,247,250,0.2)] text-white backdrop-blur-md';

  const boxClasses =
    tone === 'on-light'
      ? 'bg-hs-indigo text-hs-surface'
      : 'bg-hs-surface text-hs-indigo';

  return (
    <div
      className={`inline-flex items-center gap-2.5 rounded-[2px] border py-1 pl-1 pr-3 ${wrapperClasses} ${className}`}
    >
      <span
        className={`hs-tabular inline-flex h-[22px] min-w-[22px] items-center justify-center rounded-[2px] px-1 text-[12px] font-medium leading-none ${boxClasses}`}
      >
        {index}
      </span>
      <span className="type-chip">{label}</span>
    </div>
  );
}
