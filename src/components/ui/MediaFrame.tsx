import { useEffect, useRef, useState } from 'react';

interface MediaFrameProps {
  src: string;
  alt: string;
  aspectClassName?: string;
  className?: string;
  imgClassName?: string;
  tone?: 'light' | 'dark';
  priority?: boolean;
  sizes?: string;
}

export function MediaFrame({
  src,
  alt,
  aspectClassName = 'aspect-[4/3]',
  className = '',
  imgClassName = '',
  tone = 'light',
  priority = false,
  sizes,
}: MediaFrameProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(priority);

  useEffect(() => {
    setHasError(false);
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setIsLoaded(true);
    } else if (!priority) {
      setIsLoaded(false);
    }
  }, [src, priority]);

  const bgClass = tone === 'dark' ? 'bg-hs-indigo-800' : 'bg-hs-surface-alt';

  return (
    <div className={`relative overflow-hidden ${bgClass} ${aspectClassName} ${className}`}>
      {!hasError ? (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          fetchPriority={priority ? 'high' : 'auto'}
          sizes={sizes}
          onLoad={() => setIsLoaded(true)}
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover transition-opacity duration-300 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          } ${imgClassName}`}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center"
        >
          <svg viewBox="0 0 24 24" className="h-9 w-9 opacity-25" fill="none" aria-hidden="true">
            <path
              d="M6 5v14M18 5v14M6 12h12"
              stroke={tone === 'dark' ? '#f8f7fa' : '#30295d'}
              strokeWidth="2"
              strokeLinecap="square"
            />
            <circle cx="12" cy="12" r="2.2" fill="#ed2e59" />
          </svg>
          <span
            className={`type-meta max-w-[240px] ${
              tone === 'dark' ? 'text-hs-muted-light' : 'text-hs-muted'
            }`}
          >
            {alt}
          </span>
        </div>
      )}
    </div>
  );
}
