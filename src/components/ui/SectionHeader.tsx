import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { EASE_OUT_EXPO } from '../../lib/motion';
import type { SectionChipTone } from '../../types/domain';
import { BlurWordReveal } from './BlurWordReveal';
import { SectionChip } from './SectionChip';

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: ReactNode;
  titleAccent?: string;
  description?: string;
  tone?: SectionChipTone;
  action?: ReactNode;
  className?: string;
}

/**
 * Exact 1:1 port of Scissor's animated Section Heading Row:
 * - Chip: y:16 -> 0, duration 0.8s
 * - H2: word-tokenized blur(8px) + y:40 -> 0, startDelay 0.05s, stagger 0.07s, duration 0.9s
 * - Description: y:24 -> 0, delay 0.15s, duration 0.9s
 * - Action button: y:24 -> 0, delay 0.25s, duration 0.9s
 */
export function SectionHeader({
  index,
  eyebrow,
  title,
  titleAccent,
  description,
  tone = 'on-light',
  action,
  className = '',
}: SectionHeaderProps) {
  const shouldReduceMotion = useReducedMotion();
  const isDark = tone === 'on-dark';
  const baseTextClass = isDark ? 'text-white' : 'text-hs-indigo';
  const accentTextClass = isDark ? 'text-hs-rose-soft' : 'text-hs-rose-dark';

  const renderTitle = () => {
    if (typeof title === 'string') {
      const segments = titleAccent
        ? [
            { text: title, className: baseTextClass },
            { text: titleAccent, className: accentTextClass },
          ]
        : [{ text: title, className: baseTextClass }];

      return (
        <BlurWordReveal
          segments={segments}
          trigger="inView"
          blurPx={8}
          yOffset={40}
          startDelay={0.05}
          stagger={0.07}
          duration={0.9}
        />
      );
    }
    return title;
  };

  return (
    <div
      className={`flex flex-col gap-6 desktop:flex-row desktop:items-end desktop:justify-between desktop:gap-14 ${className}`}
    >
      <div className="max-w-[680px] space-y-6">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
        >
          <SectionChip index={index} label={eyebrow} tone={tone} />
        </motion.div>

        <h2 className={`type-h2 ${baseTextClass}`}>{renderTitle()}</h2>
      </div>

      {(description || action) && (
        <div className="max-w-[520px] space-y-6 desktop:max-w-[440px]">
          {description && (
            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.9, delay: 0.15, ease: EASE_OUT_EXPO }}
              className={`type-lead ${isDark ? 'text-hs-muted-light' : 'text-hs-muted'}`}
            >
              {description}
            </motion.p>
          )}
          {action && (
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.9, delay: 0.25, ease: EASE_OUT_EXPO }}
            >
              {action}
            </motion.div>
          )}
        </div>
      )}
    </div>
  );
}
