import type { CSSProperties, ReactNode } from 'react';

interface MarqueeTickerProps {
  items: ReactNode[];
  durationSeconds?: number;
  className?: string;
  itemClassName?: string;
  dividerClassName?: string;
  showDivider?: boolean;
}

function AsteriskIcon({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={`h-3.5 w-3.5 shrink-0 ${className}`}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M8 1.5v13M2.4 4.75l11.2 6.5M13.6 4.75l-11.2 6.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function MarqueeTicker({
  items,
  durationSeconds = 34,
  className = '',
  itemClassName = '',
  dividerClassName = 'text-hs-rose',
  showDivider = true,
}: MarqueeTickerProps) {
  const trackStyle = {
    '--marquee-duration': `${durationSeconds}s`,
  } as CSSProperties;

  const renderGroup = (isDuplicate: boolean) => (
    <div
      className="flex shrink-0 items-center"
      aria-hidden={isDuplicate ? 'true' : undefined}
    >
      {items.map((item, idx) => (
        <div
          key={idx}
          className={`flex shrink-0 items-center gap-7 px-3.5 sm:gap-9 sm:px-4.5 ${itemClassName}`}
        >
          <div>{item}</div>
          {showDivider && <AsteriskIcon className={dividerClassName} />}
        </div>
      ))}
    </div>
  );

  return (
    <div className={`hs-marquee-mask overflow-hidden ${className}`}>
      <div className="hs-marquee-track" style={trackStyle}>
        {renderGroup(false)}
        {renderGroup(true)}
      </div>
    </div>
  );
}
