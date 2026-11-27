import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { CHURCH_DATA } from '../data/churchData';
import { track } from '../lib/analytics';
import { motionTokens, springs } from '../lib/motionTokens';
import { ChurchLogo } from './ChurchLogo';

type NavSurface = 'hero' | 'parchment' | 'white' | 'linen' | 'navy';

const SURFACE_BG: Record<NavSurface, string> = {
  hero: '#081C33',
  parchment: '#FAF7F2',
  white: '#FFFFFF',
  linen: '#F2ECE1',
  navy: '#0A2540',
};

const FADE_MASK =
  'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 60%, rgba(0,0,0,0.68) 74%, rgba(0,0,0,0.22) 88%, rgba(0,0,0,0) 100%)';

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [surface, setSurface] = useState<NavSurface>('hero');
  const [showFade, setShowFade] = useState(false);
  const [showNavbarCta, setShowNavbarCta] = useState(false);
  const [activeHref, setActiveHref] = useState<string>('');
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScrollOrResize = () => {
      const y = window.scrollY;

      let detectedSurface: NavSurface = 'hero';
      const surfaceEls = document.querySelectorAll<HTMLElement>('[data-nav-surface]');
      for (const el of surfaceEls) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= 40 && rect.bottom > 40) {
          const attr = el.dataset.navSurface as NavSurface | undefined;
          if (attr && attr in SURFACE_BG) {
            detectedSurface = attr;
          }
          break;
        }
      }

      setSurface(detectedSurface);
      setShowFade(detectedSurface !== 'hero' || y > 24);

      const heroCta = document.getElementById('hero-primary-cta');
      if (heroCta) {
        setShowNavbarCta(heroCta.getBoundingClientRect().bottom <= 80);
      } else {
        setShowNavbarCta(y > window.innerHeight * 0.55);
      }

      if (detectedSurface === 'hero') {
        setActiveHref('');
        return;
      }

      const probeY = y + 160;
      let currentActive = '';

      for (const link of CHURCH_DATA.navLinks) {
        const el = document.getElementById(link.href.slice(1));
        if (!el) continue;
        const sectionTop = el.getBoundingClientRect().top + y;
        if (probeY >= sectionTop) {
          currentActive = link.href;
        }
      }

      const nearBottom =
        window.innerHeight + y >= document.documentElement.scrollHeight - 40;
      if (nearBottom && CHURCH_DATA.navLinks.length > 0) {
        currentActive = CHURCH_DATA.navLinks[CHURCH_DATA.navLinks.length - 1].href;
      }

      setActiveHref(currentActive);
    };

    onScrollOrResize();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key === 'Tab' && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const handlePrimaryCtaClick = (source: string) => {
    track('cta_visita_click', { source });
    setMobileOpen(false);
  };

  const isDarkSurface = surface === 'hero' || surface === 'navy';

  return (
    <header className="fixed top-0 inset-x-0 z-40">
      <div
        aria-hidden="true"
        style={{
          backgroundColor: SURFACE_BG[surface],
          maskImage: FADE_MASK,
          WebkitMaskImage: FADE_MASK,
        }}
        className={`pointer-events-none absolute inset-x-0 top-0 -z-10 h-[102px] backdrop-blur-[6px] transition-[background-color,opacity] duration-300 ${
          !showFade ? 'opacity-0' : surface === 'hero' ? 'opacity-85' : 'opacity-100'
        }`}
      />

      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[#0A2540] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
      >
        Ir al contenido principal
      </a>

      <LayoutGroup id="navbar-layout">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:grid lg:h-[80px] lg:grid-cols-[1fr_auto_1fr] lg:grid-rows-1 lg:px-8">
          <a
            href="#inicio"
            className={`flex items-center gap-3 whitespace-nowrap shrink-0 rounded-md py-1 lg:col-start-1 lg:row-start-1 lg:justify-self-start ${
              isDarkSurface ? 'focus-visible:outline-[#F4D35E]' : ''
            }`}
            aria-label={`${CHURCH_DATA.identity.name}, ir al inicio`}
          >
            <ChurchLogo
              variant={isDarkSurface ? 'light' : 'dark'}
              className="h-11 w-11 shrink-0"
            />
            <span
              className={`font-display text-xl font-bold tracking-tight transition-colors duration-300 ${
                isDarkSurface ? 'text-white' : 'text-[#0A2540]'
              }`}
            >
              {CHURCH_DATA.identity.shortName}
            </span>
          </a>

          <motion.nav
            layout="position"
            transition={reduce ? { duration: 0.15 } : springs.layoutNav}
            aria-label="Navegación principal"
            className={`hidden lg:flex items-center gap-7 z-10 lg:row-start-1 ${
              showNavbarCta
                ? 'lg:col-start-2 lg:col-span-1 lg:justify-self-center'
                : 'lg:col-start-2 lg:col-span-2 lg:justify-self-end'
            }`}
          >
            {CHURCH_DATA.navLinks.map((link) => {
              const isActive = surface !== 'hero' && activeHref === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative whitespace-nowrap shrink-0 py-2 text-[15px] font-semibold transition-colors duration-200 ${
                    isDarkSurface
                      ? isActive
                        ? 'text-white focus-visible:outline-[#F4D35E]'
                        : 'text-white/95 hover:text-[#F4D35E] focus-visible:outline-[#F4D35E]'
                      : isActive
                        ? 'text-[#0A2540]'
                        : 'text-[#1C1917] hover:text-[#003B73]'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-indicator"
                      transition={reduce ? { duration: 0.12 } : springs.snappy}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 -bottom-0.5 h-[2.5px] rounded-full bg-[#E6C619]"
                    />
                  )}
                </a>
              );
            })}
          </motion.nav>

          <div className="flex items-center justify-self-end shrink-0 lg:col-start-3 lg:row-start-1">
            <AnimatePresence initial={false} mode="popLayout">
              {showNavbarCta && (
                <motion.a
                  key="navbar-cta"
                  href="#planifica-visita"
                  onClick={() => handlePrimaryCtaClick('navbar')}
                  initial={{ opacity: 0, x: reduce ? 0 : 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: reduce ? 0 : 12 }}
                  transition={{
                    duration: reduce ? motionTokens.duration.instant : motionTokens.duration.fast,
                    ease: motionTokens.easing.smooth,
                  }}
                  className={`hidden lg:inline-flex min-h-[44px] items-center justify-center whitespace-nowrap shrink-0 rounded-md bg-[#E6C619] px-4 py-2.5 text-sm font-bold text-[#0A2540] hover:bg-[#D4B410] active:scale-[0.98] transition-[background-color,transform] duration-150 ${
                    isDarkSurface ? 'focus-visible:outline-[#F4D35E]' : ''
                  }`}
                >
                  Planifica tu visita
                </motion.a>
              )}
            </AnimatePresence>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Abrir menú de navegación"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              className={`inline-flex lg:hidden min-h-[44px] items-center justify-center gap-2 rounded-md border px-3.5 text-sm font-semibold active:scale-[0.98] transition-[background-color,border-color,color,transform] duration-200 ${
                isDarkSurface
                  ? 'border-white/45 bg-[#081C33]/45 text-white hover:bg-[#081C33]/70 focus-visible:outline-[#F4D35E]'
                  : 'border-[#0A2540]/20 bg-white text-[#0A2540] hover:bg-[#F2ECE1]'
              }`}
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
              <span>Menú</span>
            </button>
          </div>
        </div>
      </LayoutGroup>

      <AnimatePresence>
        {mobileOpen && (
          <div
            className="fixed inset-0 z-50 lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Menú de navegación móvil"
            id="mobile-nav-drawer"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: motionTokens.duration.fast, ease: motionTokens.easing.sharp }}
              className="fixed inset-0 bg-[#0A2540]/60"
              aria-hidden="true"
              onClick={() => {
                setMobileOpen(false);
                menuButtonRef.current?.focus();
              }}
            />
            <motion.div
              ref={drawerRef}
              initial={{ opacity: reduce ? 0 : 1, x: reduce ? 0 : '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: reduce ? 0 : 1, x: reduce ? 0 : '100%' }}
              transition={
                reduce
                  ? { duration: motionTokens.duration.instant }
                  : { duration: motionTokens.duration.normal, ease: motionTokens.easing.smooth }
              }
              className="fixed inset-y-0 right-0 flex w-full max-w-xs flex-col border-l border-[#0A2540]/12 bg-[#FAF7F2] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#0A2540]/12 px-5 py-4">
                <div className="flex items-center gap-2.5">
                  <ChurchLogo variant="dark" className="h-10 w-10" />
                  <span className="font-display text-lg font-bold tracking-tight text-[#0A2540]">
                    {CHURCH_DATA.identity.shortName}
                  </span>
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    menuButtonRef.current?.focus();
                  }}
                  aria-label="Cerrar menú"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-md text-[#0A2540] hover:bg-[#F2ECE1] transition-colors"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Enlaces móviles" className="flex-1 overflow-y-auto px-5 py-6">
                <ul className="divide-y divide-[#0A2540]/10">
                  {CHURCH_DATA.navLinks.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        className="flex min-h-[48px] items-center px-2 text-base font-semibold text-[#1C1917] hover:text-[#003B73] transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="border-t border-[#0A2540]/12 bg-white p-5">
                <a
                  href="#planifica-visita"
                  onClick={() => handlePrimaryCtaClick('mobile_drawer')}
                  className="flex min-h-[48px] w-full items-center justify-center rounded-md bg-[#E6C619] px-5 py-3 text-sm font-bold text-[#0A2540] hover:bg-[#D4B410] transition-colors"
                >
                  Planifica tu visita este domingo
                </a>
                <p className="mt-3 text-center text-xs text-[#57534E] tabular-nums">
                  Domingos 9:00 AM (ayuno) y 10:30 AM · Ate - Santa Anita, Lima
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </header>
  );
};
