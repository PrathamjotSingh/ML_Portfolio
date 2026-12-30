import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Download } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';

export default function Navbar() {
  const [activeId, setActiveId] = useState('introduction');
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 32);

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(1, y / docHeight) : 0);

      const threshold = y + window.innerHeight * 0.3;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && el.offsetTop <= threshold) {
          setActiveId(NAV_ITEMS[i].id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleNavClick = (id) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          menuOpen
            ? 'bg-[#20232C] border-b border-[#F5F1E8]/12 py-4'
            : scrolled
              ? 'bg-[#F5F1E8]/94 backdrop-blur-md border-b border-[#20232C]/12 py-3'
              : 'bg-[#F5F1E8]/80 backdrop-blur-xs py-5'
        }`}
      >
        {/* Minimal scroll progress hairline */}
        {!menuOpen && (
          <div
            className="absolute bottom-0 left-0 h-[2px] bg-[#4565E8] transition-[width] duration-150 ease-out"
            style={{ width: `${progress * 100}%` }}
            aria-hidden="true"
          />
        )}

        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
          {/* Editorial Monogram — full name shown cleanly at 2xl+ to prevent laptop collision */}
          <a
            href="#introduction"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('introduction');
            }}
            className="group flex shrink-0 items-center gap-3 focus:outline-none"
          >
            <span
              className={`inline-flex h-8 w-8 shrink-0 items-center justify-center font-display text-xs font-bold tracking-widest transition-colors ${
                menuOpen
                  ? 'bg-[#C7D66B] text-[#20232C]'
                  : 'bg-[#20232C] text-[#F5F1E8] group-hover:bg-[#4565E8]'
              }`}
            >
              {PROFILE.shortMark}
            </span>
            <span
              className={`hidden whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.18em] sm:inline xl:hidden 2xl:inline ${
                menuOpen ? 'text-[#F5F1E8]/85' : 'text-[#20232C]/75'
              }`}
            >
              Prathamjot S. Bharaj
            </span>
          </a>

          {/* Desktop Numbered Navigation (all 7 items guaranteed single-line from 1280px+) */}
          <nav
            aria-label="Primary navigation"
            className="hidden min-w-0 items-center gap-3.5 xl:flex 2xl:gap-5"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`group relative flex shrink-0 items-baseline gap-1 py-1 text-[11px] font-medium tracking-[0.04em] transition-colors 2xl:gap-1.5 2xl:text-[11.5px] 2xl:tracking-[0.06em] ${
                    isActive ? 'text-[#20232C]' : 'text-[#20232C]/58 hover:text-[#20232C]'
                  }`}
                >
                  <span
                    className={`tnum text-[10px] font-semibold transition-colors ${
                      isActive ? 'text-[#4565E8]' : 'text-[#20232C]/38 group-hover:text-[#F28B45]'
                    }`}
                  >
                    {item.num}
                  </span>
                  <span className="whitespace-nowrap">{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-bar"
                      className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#4565E8]"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Action & Mobile Trigger */}
          <div className="flex shrink-0 items-center gap-3">
            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFileName}
              className={`hidden shrink-0 items-center gap-1.5 whitespace-nowrap border px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] transition-colors md:inline-flex ${
                menuOpen
                  ? 'border-[#F5F1E8]/30 text-[#F5F1E8] hover:border-[#C7D66B] hover:text-[#C7D66B]'
                  : 'border-[#20232C]/25 text-[#20232C] hover:border-[#20232C] hover:bg-[#20232C] hover:text-[#F5F1E8]'
              }`}
            >
              Resume
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className={`inline-flex h-10 shrink-0 items-center gap-2 border px-3 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors xl:hidden ${
                menuOpen
                  ? 'border-[#F5F1E8]/30 text-[#F5F1E8] hover:border-[#C7D66B] hover:text-[#C7D66B]'
                  : 'border-[#20232C]/20 text-[#20232C] hover:border-[#4565E8] hover:text-[#4565E8]'
              }`}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              <span className="tnum hidden sm:inline">
                {NAV_ITEMS.find((n) => n.id === activeId)?.num ?? '01'}
              </span>
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Viewport Mobile / Tablet Editorial Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-40 flex h-[100dvh] w-full flex-col justify-between overflow-y-auto bg-[#20232C] px-6 pb-8 pt-24 text-[#F5F1E8] xl:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeId === item.id;
                return (
                  <motion.a
                    key={item.id}
                    href={`#${item.id}`}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.035 * idx, duration: 0.28 }}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className="rule-b-light group flex items-baseline justify-between py-4"
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`tnum font-display text-sm font-semibold ${
                          isActive ? 'text-[#C7D66B]' : 'text-[#F28B45]'
                        }`}
                      >
                        {item.num}
                      </span>
                      <span
                        className={`font-display text-2xl font-medium tracking-tight transition-transform group-hover:translate-x-1 sm:text-3xl ${
                          isActive ? 'text-[#F5F1E8]' : 'text-[#F5F1E8]/78'
                        }`}
                      >
                        {item.label}
                      </span>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#F5F1E8]/40 transition-colors group-hover:text-[#C7D66B]" />
                  </motion.a>
                );
              })}
            </nav>

            <div className="mt-8 flex flex-col gap-5 pt-4">
              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                className="inline-flex w-full items-center justify-center gap-2 bg-[#C7D66B] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#20232C] transition-colors hover:bg-[#F5F1E8]"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>

              <div className="flex flex-wrap items-center justify-between gap-3 text-xs uppercase tracking-[0.14em] text-[#F5F1E8]/60">
                <span>{PROFILE.location}</span>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="normal-case tracking-normal text-[#C7D66B] underline underline-offset-4"
                >
                  {PROFILE.email}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
