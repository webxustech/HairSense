import { useCallback, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface BeforeAfterSliderProps {
  beforeImage: string;
  beforeAlt: string;
  afterImage: string;
  afterAlt: string;
}

/**
 * Interactive pointer, touch & keyboard-accessible before/after slider
 * using clip-path for zero layout thrashing (DESIGN.md §7.2 & §9).
 */
export function BeforeAfterSlider({
  beforeImage,
  beforeAlt,
  afterImage,
  afterAlt,
}: BeforeAfterSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(96, Math.max(4, raw)));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((prev) => Math.max(4, prev - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((prev) => Math.min(96, prev + 5));
    }
  };

  return (
    <div
      ref={containerRef}
      role="slider"
      tabIndex={0}
      aria-label="Before and after transformation comparison"
      aria-valuemin={4}
      aria-valuemax={96}
      aria-valuenow={Math.round(position)}
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className="relative aspect-[5/4] w-full select-none overflow-hidden rounded-[2px] bg-hs-indigo-950 touch-none cursor-ew-resize"
    >
      {/* After Image (Full Base Layer) */}
      <img
        src={afterImage}
        alt={afterAlt}
        draggable={false}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />

      {/* Before Image (Clipped Overlay) */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <img
          src={beforeImage}
          alt={beforeAlt}
          draggable={false}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Corner Glass Labels */}
      <span className="pointer-events-none absolute left-4 top-4 rounded-[2px] border border-white/20 bg-[rgba(28,23,56,0.62)] px-2.5 py-1 text-[12px] font-medium text-white backdrop-blur-sm">
        Before
      </span>
      <span className="pointer-events-none absolute right-4 top-4 rounded-[2px] border border-white/20 bg-[rgba(28,23,56,0.62)] px-2.5 py-1 text-[12px] font-medium text-white backdrop-blur-sm">
        After
      </span>

      {/* Crisp 2px Vertical Divider + Rose-Accented Handle */}
      <div
        className="pointer-events-none absolute inset-y-0 z-10 w-[2px] -translate-x-1/2 bg-white"
        style={{ left: `${position}%` }}
      >
        <div
          className={`absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-hs-indigo text-white shadow-[0_8px_24px_rgba(28,23,56,0.35)] transition-transform duration-150 ${
            isDragging ? 'scale-110 bg-hs-rose' : ''
          }`}
        >
          <ChevronLeft className="h-4 w-4 -mr-0.5 text-hs-rose-soft" aria-hidden="true" />
          <ChevronRight className="h-4 w-4 -ml-0.5 text-hs-rose-soft" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
