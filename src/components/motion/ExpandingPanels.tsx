import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EASE_OUT_EXPO } from '../../lib/motion';
import type { ExpandingPanelItem } from '../../types/domain';

interface ExpandingPanelsProps {
  panels: ExpandingPanelItem[];
}

/**
 * Exact mirror of Scissor's 5-panel horizontal expanding gallery
 * (duration: 0.7s, ease: [0.16, 1, 0.3, 1]).
 */
export function ExpandingPanels({ panels }: ExpandingPanelsProps) {
  const [activeId, setActiveId] = useState<string>(panels[0]?.id ?? '');

  return (
    <div className="space-y-3 tablet:space-y-0">
      {/* Desktop (>=1200px) & Tablet (810-1199px) horizontal expanding panels */}
      <div className="hidden h-[440px] gap-3 tablet:flex desktop:h-[540px]">
        {panels.map((panel) => {
          const isActive = panel.id === activeId;
          return (
            <motion.div
              key={panel.id}
              onMouseEnter={() => setActiveId(panel.id)}
              onClick={() => setActiveId(panel.id)}
              role="button"
              tabIndex={0}
              aria-expanded={isActive}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveId(panel.id);
                }
              }}
              animate={{ flexGrow: isActive ? 3.2 : 1 }}
              transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
              className="group relative flex min-w-0 flex-1 basis-0 flex-col justify-between overflow-hidden rounded-[2px] bg-hs-indigo-950 p-5 text-left cursor-pointer"
            >
              <img
                src={panel.image}
                alt={panel.imageAlt}
                loading="lazy"
                decoding="async"
                className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isActive ? 'scale-100' : 'scale-105'
                }`}
              />
              {/* Exact Scissor bottom-only gradient (35% -> 100%, 0.72) keeps top 65% luminous */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{ background: 'var(--hs-panel-scrim)' }}
                aria-hidden="true"
              />

              <div className="relative z-10 flex items-center justify-between">
                <span className="hs-tabular inline-flex h-6 min-w-6 items-center justify-center rounded-[2px] border border-white/25 bg-white/12 px-1.5 text-[12px] font-medium text-white backdrop-blur-sm">
                  {panel.index}
                </span>
                {isActive && (
                  <Link
                    to={`/?service=${panel.serviceId}#booking`}
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-[2px] bg-hs-rose text-white transition-colors hover:bg-hs-rose-dark"
                    aria-label={`Book ${panel.title}`}
                  >
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )}
              </div>

              <div className="relative z-10 space-y-2">
                <h3 className="type-h4 text-white">{panel.title}</h3>
                <motion.p
                  initial={false}
                  animate={{
                    opacity: isActive ? 1 : 0,
                    y: isActive ? 0 : 10,
                    height: isActive ? 'auto' : 0,
                  }}
                  transition={{
                    duration: 0.45,
                    delay: isActive ? 0.12 : 0,
                    ease: EASE_OUT_EXPO,
                  }}
                  className="type-meta max-w-[320px] overflow-hidden text-white/85"
                >
                  {panel.caption}
                </motion.p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Mobile (<810px) tap-to-expand vertical stack */}
      <div className="grid grid-cols-1 gap-3 tablet:hidden">
        {panels.map((panel) => {
          const isActive = panel.id === activeId;
          return (
            <button
              key={panel.id}
              type="button"
              onClick={() => setActiveId(panel.id)}
              aria-expanded={isActive}
              className={`relative overflow-hidden rounded-[2px] bg-hs-indigo-950 text-left transition-all duration-500 ${
                isActive ? 'h-[300px]' : 'h-[112px]'
              }`}
            >
              <img
                src={panel.image}
                alt={panel.imageAlt}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{ background: 'var(--hs-panel-scrim)' }}
                aria-hidden="true"
              />
              <div className="relative z-10 flex h-full flex-col justify-between p-4">
                <span className="hs-tabular inline-flex h-6 w-fit items-center rounded-[2px] border border-white/25 bg-white/12 px-1.5 text-[12px] font-medium text-white backdrop-blur-sm">
                  {panel.index}
                </span>
                <div className="space-y-1">
                  <h3 className="type-h4 text-white">{panel.title}</h3>
                  {isActive && <p className="type-meta text-white/85">{panel.caption}</p>}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
