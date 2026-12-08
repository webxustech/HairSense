import { Fragment, useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { EASE_OUT_EXPO } from '../../lib/motion';

export interface WordSegment {
  text: string;
  className?: string;
  lineBreakAfter?: boolean;
}

interface BlurWordRevealProps {
  segments: WordSegment[];
  trigger?: 'mount' | 'inView';
  blurPx?: number;
  yOffset?: number;
  startDelay?: number;
  stagger?: number;
  duration?: number;
  className?: string;
}

/**
 * Exact 1:1 port of Scissor's word-tokenized blur + lift text reveal:
 * - Homepage Hero H1: trigger="mount", blurPx=10, yOffset=50, startDelay=0.2, stagger=0.08, duration=1.0
 * - Page Hero H1/Accent: trigger="mount", blurPx=10, yOffset=40, startDelay=0.2/0.4, stagger=0.06, duration=0.9
 * - Section H2s: trigger="inView", blurPx=8, yOffset=40, startDelay=0.05, stagger=0.07, duration=0.9
 *
 * Uses a single parent `useInView` observer so every word across wrapped lines
 * starts in one synchronized stagger wave rather than triggering line-by-line.
 */
export function BlurWordReveal({
  segments,
  trigger = 'inView',
  blurPx = 8,
  yOffset = 40,
  startDelay = 0.05,
  stagger = 0.07,
  duration = 0.9,
  className = '',
}: BlurWordRevealProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const isInView = useInView(containerRef, { once: true, amount: 0.2 });

  const words: Array<{
    text: string;
    className?: string;
    isEndOfLine: boolean;
    lineBreakAfter: boolean;
  }> = [];

  segments.forEach((seg) => {
    const parts = seg.text.trim().split(/\s+/).filter(Boolean);
    parts.forEach((part, partIdx) => {
      const isLastInSeg = partIdx === parts.length - 1;
      const breakAfter = Boolean(seg.lineBreakAfter && isLastInSeg);
      words.push({
        text: part,
        className: seg.className,
        isEndOfLine: breakAfter,
        lineBreakAfter: breakAfter,
      });
    });
  });

  if (words.length > 0) {
    words[words.length - 1].isEndOfLine = true;
  }

  const shouldShow = trigger === 'mount' || isInView;

  return (
    <span ref={containerRef} className={`inline-block ${className}`}>
      {words.map((word, idx) => (
        <Fragment key={`${word.text}-${idx}`}>
          <motion.span
            initial={
              shouldReduceMotion
                ? false
                : { opacity: 0.001, y: yOffset, filter: `blur(${blurPx}px)` }
            }
            animate={
              shouldReduceMotion || shouldShow
                ? { opacity: 1, y: 0, filter: 'blur(0px)' }
                : { opacity: 0.001, y: yOffset, filter: `blur(${blurPx}px)` }
            }
            transition={{
              duration,
              delay: startDelay + idx * stagger,
              ease: EASE_OUT_EXPO,
            }}
            className={`inline-block will-change-transform ${word.isEndOfLine ? '' : 'mr-[0.24em]'} ${word.className ?? ''}`}
          >
            {word.text}
          </motion.span>
          {word.lineBreakAfter && <br />}
        </Fragment>
      ))}
    </span>
  );
}
