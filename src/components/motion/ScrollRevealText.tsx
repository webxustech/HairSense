import { useMemo, useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'motion/react';

interface ScrollRevealWordProps {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
  isHighlighted: boolean;
  dimOpacity: number;
}

function ScrollRevealWord({
  word,
  progress,
  range,
  isHighlighted,
  dimOpacity,
}: ScrollRevealWordProps) {
  const opacity = useTransform(progress, range, [dimOpacity, 1]);

  return (
    <span className="relative inline-block whitespace-pre">
      <motion.span
        style={{ opacity }}
        className={isHighlighted ? 'text-hs-rose' : 'text-hs-indigo'}
      >
        {word}
      </motion.span>
    </span>
  );
}

interface ScrollRevealTextProps {
  text: string;
  highlights?: string[];
  as?: 'h2' | 'h3' | 'p';
  dimOpacity?: number;
  className?: string;
}

/**
 * Exact port of Scissor's ScrollRevealText component:
 * word-by-word scroll opacity [0.16 -> 1] over viewport ["start 85%", "end 40%"],
 * with rose (#ed2e59) accent highlights on large display text (>=30px).
 */
export function ScrollRevealText({
  text,
  highlights = [],
  as = 'h2',
  dimOpacity = 0.16,
  className = '',
}: ScrollRevealTextProps) {
  const containerRef = useRef<HTMLHeadingElement & HTMLParagraphElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 85%', 'end 40%'],
  });

  const highlightSet = useMemo(
    () =>
      new Set(
        highlights
          .map((w) => w.trim().toLowerCase().replace(/[^a-z0-9']/g, ''))
          .filter(Boolean),
      ),
    [highlights],
  );

  const tokens = useMemo(
    () => text.split(/(\s+)/).filter((segment) => segment.length > 0),
    [text],
  );

  const wordCount = useMemo(
    () => Math.max(1, tokens.filter((segment) => segment.trim().length > 0).length),
    [tokens],
  );

  const checkHighlight = (word: string) => {
    const normalized = word.toLowerCase().replace(/[^a-z0-9']/g, '');
    return highlightSet.has(normalized);
  };

  const Tag = as;

  if (shouldReduceMotion) {
    return (
      <Tag ref={containerRef} className={`type-statement text-hs-indigo ${className}`}>
        {tokens.map((segment, index) =>
          segment.trim() ? (
            <span
              key={index}
              className={checkHighlight(segment) ? 'text-hs-rose' : 'text-hs-indigo'}
            >
              {segment}
            </span>
          ) : (
            <span key={index}>{segment}</span>
          ),
        )}
      </Tag>
    );
  }

  let wordIndex = -1;

  return (
    <Tag ref={containerRef} className={`type-statement text-hs-indigo ${className}`}>
      {tokens.map((segment, index) => {
        if (!segment.trim()) {
          return <span key={index}>{segment}</span>;
        }
        wordIndex += 1;
        const start = wordIndex / wordCount;
        const end = Math.min(1, start + 1 / wordCount);
        return (
          <ScrollRevealWord
            key={index}
            word={segment}
            progress={scrollYProgress}
            range={[start, end]}
            isHighlighted={checkHighlight(segment)}
            dimOpacity={dimOpacity}
          />
        );
      })}
    </Tag>
  );
}
