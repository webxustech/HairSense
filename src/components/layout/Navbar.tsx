import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { BRANCHES, NAV_ITEMS } from '../../data/brand';
import { EASE_OUT_EXPO } from '../../lib/motion';
import { Button } from '../ui/Button';
import { Logo } from '../ui/Logo';

const LIGHT_HEADER_ROUTES = new Set(['/privacy', '/terms']);

export function Navbar() {
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const isLightPageTop = LIGHT_HEADER_ROUTES.has(location.pathname);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 56);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setIsDrawerOpen(false);
  }, [location.pathname, location.hash]);

  // Escape key & scroll lock while drawer is open
  useEffect(() => {
    if (!isDrawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isDrawerOpen]);

  const useDarkChrome = !isLightPageTop || isScrolled;

  const barClasses = isScrolled
    ? 'border-[rgba(248,247,250,0.14)] bg-[rgba(28,23,56,0.86)] backdrop-blur-md shadow-[0_12px_32px_rgba(28,23,56,0.20)]'
    : isLightPageTop
      ? 'border-hs-border bg-hs-surface/90 backdrop-blur-md'
      : 'border-transparent bg-transparent';

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-2 pt-3 tablet:px-4 tablet:pt-4 desktop:px-8">
        <div
          className={`mx-auto flex h-[64px] max-w-[1296px] items-center justify-between rounded-[4px] border px-4 transition-all duration-300 tablet:h-[68px] tablet:px-6 desktop:grid desktop:grid-cols-[1fr_auto_1fr] ${barClasses} ${
            useDarkChrome ? 'on-dark' : ''
          }`}
        >
          <div className="flex items-center desktop:justify-self-start">
            <Link to="/" aria-label="HAIRSENSE Home">
              <Logo tone={useDarkChrome ? 'light' : 'dark'} />
            </Link>
          </div>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center justify-center gap-7 desktop:flex desktop:justify-self-center"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.to === '/'
                  ? location.pathname === '/'
                  : location.pathname === item.to ||
                    (item.to === '/stylists' && location.pathname.startsWith('/stylists/'));

              const textClass = useDarkChrome
                ? isActive
                  ? 'text-white'
                  : 'text-white/78 hover:text-white'
                : isActive
                  ? 'text-hs-indigo'
                  : 'text-hs-indigo/75 hover:text-hs-indigo';

              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`type-ui relative py-1 transition-colors duration-200 ${textClass}`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      className={`absolute -bottom-1.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full ${
                        useDarkChrome ? 'bg-hs-rose-soft' : 'bg-hs-rose'
                      }`}
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 desktop:justify-self-end">
            <div className="hidden desktop:block">
              <Button
                to="/#booking"
                variant={isScrolled ? 'primary' : useDarkChrome ? 'light' : 'indigo'}
                size="sm"
                showArrow
              >
                Book a chair
              </Button>
            </div>

            <button
              type="button"
              onClick={() => setIsDrawerOpen((prev) => !prev)}
              aria-expanded={isDrawerOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={isDrawerOpen ? 'Close menu' : 'Open menu'}
              className={`inline-flex h-11 items-center gap-2 rounded-[2px] border px-3.5 text-[14px] font-medium transition-colors desktop:hidden cursor-pointer ${
                useDarkChrome
                  ? 'border-white/20 bg-white/10 text-white hover:bg-white/18'
                  : 'border-hs-border bg-hs-surface-pure text-hs-indigo hover:border-hs-indigo'
              }`}
            >
              <span>{isDrawerOpen ? 'Close' : 'Menu'}</span>
              {isDrawerOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Full-viewport Mobile / Tablet Navigation Drawer (<1200px matching Scissor) */}
      <AnimatePresence>
        {isDrawerOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
            className="on-dark fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-hs-indigo-950 px-5 pb-8 pt-28 text-hs-surface tablet:px-8 desktop:hidden"
          >
            <nav aria-label="Mobile navigation" className="space-y-3">
              {NAV_ITEMS.map((item, idx) => (
                <motion.div
                  key={item.to}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.04 * idx, ease: EASE_OUT_EXPO }}
                >
                  <Link
                    to={item.to}
                    onClick={() => setIsDrawerOpen(false)}
                    className="block border-b border-white/10 py-3 text-[34px] font-medium leading-tight tracking-[-0.03em] text-white transition-colors hover:text-hs-rose-soft"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="space-y-6 pt-8">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {BRANCHES.map((branch) => (
                  <div
                    key={branch.id}
                    className="rounded-[2px] border border-white/12 bg-hs-indigo/70 p-3.5"
                  >
                    <p className="type-chip text-hs-rose-soft">{branch.city}</p>
                    <p className="type-meta mt-1 text-white/85">{branch.district}</p>
                  </div>
                ))}
              </div>

              <Button
                to="/#booking"
                variant="primary"
                showArrow
                onClick={() => setIsDrawerOpen(false)}
                className="w-full"
              >
                Book a chair
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
