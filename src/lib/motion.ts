import type { Transition, Variants } from 'motion/react';

/**
 * Exact easing curves & spring physics extracted from https://scissor.framer.website
 * (see docs/DESIGN.md §7.1).
 */
export const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const EASE_CROSSFADE: [number, number, number, number] = [0.65, 0, 0.35, 1];

export const SPRING_SNAPPY: Transition = {
  type: 'spring',
  stiffness: 500,
  damping: 60,
  mass: 1,
};

export const SPRING_SMOOTH: Transition = {
  type: 'spring',
  stiffness: 160,
  damping: 32,
  mass: 0.6,
};

export const SPRING_BOUNCE: Transition = {
  type: 'spring',
  bounce: 0.2,
  duration: 0.4,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.18,
} as const;

export const FADE_UP_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: EASE_OUT_EXPO,
    },
  },
};
