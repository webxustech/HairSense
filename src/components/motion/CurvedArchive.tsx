import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';
import type { LookbookItem } from '../../types/domain';

interface CurvedArchiveProps {
  items: LookbookItem[];
}

interface CurvedCardProps {
  item: LookbookItem;
  index: number;
  count: number;
  pos: MotionValue<number>;
  scale: number;
  cardWidth: number;
  cardHeight: number;
  spacing: number;
  curve: number;
  tilt: number;
}

/**
 * Exact mathematical port of Scissor's CurvedArchive card component (`Ot`):
 * circular distance `d`, parabolic Y-drop `min(d^2, 16) * curve`, tilt clamp ±14deg,
 * bottom-center transformOrigin, and progressive depth scale.
 */
function CurvedCard({
  item,
  index,
  count,
  pos,
  scale,
  cardWidth,
  cardHeight,
  spacing,
  curve,
  tilt,
}: CurvedCardProps) {
  const offset = useTransform(pos, (value) => {
    return (((index - value + count / 2) % count) + count) % count - count / 2;
  });

  const x = useTransform(offset, (d) => d * spacing * scale);
  const y = useTransform(offset, (d) => Math.min(d * d, 16) * curve * scale);
  const rotate = useTransform(offset, (d) => Math.max(-14, Math.min(14, d * tilt)));
  const cardScale = useTransform(offset, (d) => 1 - Math.min(Math.abs(d) * 0.11, 0.5));
  const opacity = useTransform(offset, (d) => (Math.abs(d) > 6 ? 0 : 1));
  const zIndex = useTransform(offset, (d) => 100 - Math.round(Math.abs(d) * 10));

  const w = cardWidth * scale;
  const h = cardHeight * scale;

  return (
    <motion.figure
      style={{
        position: 'absolute',
        left: '50%',
        top: '50%',
        width: w,
        height: h,
        marginLeft: -w / 2,
        marginTop: -h / 2,
        x,
        y,
        rotate,
        scale: cardScale,
        opacity,
        zIndex,
        transformOrigin: '50% 100%',
      }}
      className="overflow-hidden rounded-none bg-hs-indigo/10"
    >
      <img
        src={item.image}
        alt={item.alt}
        loading="lazy"
        decoding="async"
        draggable={false}
        className="block h-full w-full object-cover"
      />
    </motion.figure>
  );
}

/**
 * Exact port of Scissor's scroll-driven Curved Archive (`kt`):
 * Pinned sticky viewport whose scroll progress smoothly rotates all 14 lookbook
 * portraits across a parabolic arc with spring physics + 72-tick architectural ruler.
 */
export function CurvedArchive({ items }: CurvedArchiveProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [containerWidth, setContainerWidth] = useState(1280);
  const [activeIndex, setActiveIndex] = useState(0);

  const count = Math.max(items.length, 1);

  useEffect(() => {
    const el = outerRef.current;
    if (!el) return;
    const measure = () => {
      setContainerWidth(el.getBoundingClientRect().width || 1280);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  const isMobile = containerWidth < 810;
  const isTablet = containerWidth >= 810 && containerWidth < 1200;

  // Exact Scissor responsive geometry (Phone: 180x250 curve 5 spacing 200; Tablet: 250x345; Desktop: 320x440 curve 9 spacing 290)
  const scale = isMobile
    ? 1
    : isTablet
      ? Math.max(0.85, Math.min(1.05, containerWidth / 1000))
      : Math.max(0.75, Math.min(1.2, containerWidth / 1440));
  const cardWidth = isMobile ? 180 : isTablet ? 250 : 320;
  const cardHeight = isMobile ? 250 : isTablet ? 345 : 440;
  const spacing = isMobile ? 200 : isTablet ? 245 : 290;
  const curve = isMobile ? 5 : isTablet ? 7 : 9;
  const tilt = isMobile ? 3.0 : isTablet ? 3.4 : 3.8;
  const tickCount = isMobile ? 42 : 72;

  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset: ['start start', 'end end'],
  });

  const rawPos = useTransform(scrollYProgress, [0, 1], [0, count - 1]);
  const springPos = useSpring(rawPos, { stiffness: 160, damping: 32, mass: 0.6 });
  const pos = shouldReduceMotion ? rawPos : springPos;

  useMotionValueEvent(pos, 'change', (latest) => {
    const idx = ((Math.round(latest) % count) + count) % count;
    setActiveIndex((prev) => (prev === idx ? prev : idx));
  });

  const activeTick = count > 1 ? Math.round((activeIndex / (count - 1)) * (tickCount - 1)) : 0;

  return (
    <div
      ref={outerRef}
      style={{ height: shouldReduceMotion ? '560px' : isMobile ? '220vh' : '280vh' }}
      className="relative w-full"
    >
      <div
        role="group"
        aria-label="HAIRSENSE studio lookbook archive"
        className="sticky top-0 flex h-screen min-h-[520px] w-full flex-col justify-center overflow-hidden pb-10 pt-14 tablet:min-h-[560px] tablet:pt-16"
      >
        {/* Parabolic Curved Card Stage */}
        <div
          className="relative flex-1 w-full"
          style={{ minHeight: cardHeight * scale + 100 }}
        >
          {items.map((item, idx) => (
            <CurvedCard
              key={item.id}
              item={item}
              index={idx}
              count={count}
              pos={pos}
              scale={scale}
              cardWidth={cardWidth}
              cardHeight={cardHeight}
              spacing={spacing}
              curve={curve}
              tilt={tilt}
            />
          ))}
        </div>

        {/* Exact Scissor Architectural Ruler + Caption (adapts tick count cleanly on 390px mobile) */}
        <div className="mt-4 flex flex-col items-center gap-3 px-4">
          <div className="flex h-[22px] items-end justify-center gap-[5px]" aria-hidden="true">
            {Array.from({ length: tickCount }).map((_, tickIdx) => {
              const isCurrent = tickIdx === activeTick;
              const isMajor = tickIdx % 6 === 0;
              return (
                <span
                  key={tickIdx}
                  style={{
                    width: 1,
                    height: isCurrent ? 22 : isMajor ? 14 : 8,
                  }}
                  className={`transition-all duration-300 ${
                    isCurrent ? 'bg-hs-rose' : 'bg-hs-indigo/25'
                  }`}
                />
              );
            })}
          </div>
          <p className="hs-tabular type-meta text-hs-muted">
            {String(activeIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')} ·{' '}
            <span className="text-hs-indigo">{items[activeIndex]?.caption}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
