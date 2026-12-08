interface LogoProps {
  tone?: 'light' | 'dark';
  className?: string;
}

export function Logo({ tone = 'light', className = '' }: LogoProps) {
  const isLight = tone === 'light';
  const textColor = isLight ? 'text-hs-surface' : 'text-hs-indigo';
  const frameBg = isLight ? 'bg-hs-surface/14 border-hs-surface/22' : 'bg-hs-indigo border-hs-indigo';
  const strokeColor = '#f8f7fa';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <span
        className={`inline-flex h-8 w-8 items-center justify-center rounded-[2px] border transition-colors ${frameBg}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none">
          <path
            d="M6 5v14M18 5v14M6 12h12"
            stroke={strokeColor}
            strokeWidth="2.2"
            strokeLinecap="square"
          />
          <circle cx="12" cy="12" r="2.3" fill="#ed2e59" />
        </svg>
      </span>
      <span
        className={`text-[18px] font-medium tracking-[0.14em] uppercase leading-none ${textColor}`}
      >
        HAIRSENSE
      </span>
    </span>
  );
}
