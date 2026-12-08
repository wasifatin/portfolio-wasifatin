import React, { useEffect, useRef, useState } from 'react';
import { SITE_CONTENT } from '../content';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useScrollSpy } from '../hooks/useScrollSpy';

const SECTION_IDS = SITE_CONTENT.navLinks.map((link) => link.id);

export const Navbar: React.FC = () => {
  const activeId = useScrollSpy(SECTION_IDS);
  const reducedMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 24);

      if (menuOpen) {
        setHidden(false);
        lastScrollY.current = currentY;
        return;
      }

      if (currentY <= 80) {
        setHidden(false);
      } else if (currentY > lastScrollY.current + 6) {
        setHidden(true);
      } else if (currentY < lastScrollY.current - 6) {
        setHidden(false);
      }

      lastScrollY.current = currentY;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const handleMobileNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-primary ${
          hidden && !menuOpen ? '-translate-y-full' : 'translate-y-0'
        } ${
          scrolled || menuOpen
            ? 'bg-espresso-deep/80 backdrop-blur-md border-b border-cream/10 shadow-espresso-sm'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex h-16 sm:h-20 max-w-[1600px] items-center justify-between px-5 sm:px-8 lg:px-12"
        >
          {/* Logo */}
          <a
            href="#home"
            className="group relative inline-flex items-center gap-1.5 text-xs sm:text-sm font-black uppercase tracking-widest text-cream transition-colors duration-500 ease-primary hover:text-caramel focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel focus-visible:ring-offset-4 focus-visible:ring-offset-espresso rounded-sm py-1"
          >
            <span>{SITE_CONTENT.identity.logoFirst}</span>
            <span className="inline-block transition-transform duration-500 ease-primary group-hover:translate-x-1">
              {SITE_CONTENT.identity.logoLast}
            </span>
            <span
              aria-hidden="true"
              className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-caramel transition-transform duration-500 ease-primary group-hover:scale-x-100"
            />
          </a>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-5 lg:gap-7">
            {SITE_CONTENT.navLinks.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? 'location' : undefined}
                    className={`group relative inline-block py-1.5 text-[11px] font-medium uppercase tracking-wider transition-colors duration-500 ease-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel focus-visible:ring-offset-4 focus-visible:ring-offset-espresso rounded-sm ${
                      isActive
                        ? 'text-caramel'
                        : 'text-cream/80 hover:text-cream'
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-0 left-0 h-px w-full origin-left bg-caramel transition-transform duration-500 ease-primary ${
                        isActive
                          ? 'scale-x-100'
                          : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Mobile hamburger */}
          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden relative z-50 flex h-10 w-10 items-center justify-center rounded-full text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel focus-visible:ring-offset-4 focus-visible:ring-offset-espresso"
          >
            <span className="sr-only">
              {menuOpen ? 'Close menu' : 'Open menu'}
            </span>
            <span className="relative h-3.5 w-6">
              <span
                className={`absolute left-0 block h-px w-6 bg-current transition-all duration-500 ease-primary ${
                  menuOpen ? 'top-1.5 rotate-45' : 'top-0.5 rotate-0'
                }`}
              />
              <span
                className={`absolute left-0 block h-px w-6 bg-current transition-all duration-500 ease-primary ${
                  menuOpen ? 'top-1.5 -rotate-45' : 'top-2.5 rotate-0'
                }`}
              />
            </span>
          </button>
        </nav>
      </header>

      {/* Mobile full-screen menu overlay */}
      <div
        id="mobile-navigation-drawer"
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-40 md:hidden bg-espresso-deep flex flex-col items-center justify-center px-6 transition-opacity duration-500 ease-primary ${
          menuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <nav aria-label="Mobile navigation">
          <ul className="flex flex-col items-center gap-5">
            {SITE_CONTENT.navLinks.map((item, idx) => {
              const isActive = activeId === item.id;
              return (
                <li
                  key={item.id}
                  style={{
                    transitionDelay:
                      menuOpen && !reducedMotion ? `${idx * 55}ms` : '0ms',
                  }}
                  className={`transition-all duration-500 ease-primary ${
                    menuOpen
                      ? 'translate-y-0 opacity-100'
                      : 'translate-y-6 opacity-0'
                  }`}
                >
                  <a
                    href={`#${item.id}`}
                    tabIndex={menuOpen ? 0 : -1}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={handleMobileNavClick}
                    className={`text-3xl font-black uppercase tracking-tight transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel focus-visible:ring-offset-4 focus-visible:ring-offset-espresso-deep rounded-sm ${
                      isActive ? 'text-caramel' : 'text-cream hover:text-caramel'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </>
  );
};
