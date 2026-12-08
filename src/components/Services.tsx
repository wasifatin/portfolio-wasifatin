import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SITE_CONTENT } from '../content';
import { useMaskedLineReveal } from '../hooks/useReveal';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { ArrowUpRightIcon } from './Icons';

gsap.registerPlugin(ScrollTrigger);

export const Services: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [openIndex, setOpenIndex] = useState<number>(0);

  const reducedMotion = useReducedMotion();

  useMaskedLineReveal(headingRef, '[data-mask-line]');

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const rows = list.querySelectorAll<HTMLElement>('[data-service-row]');
    if (rows.length === 0) return;

    if (reducedMotion) {
      gsap.set(rows, {
        clearProps: 'transform,opacity',
        '--rule-scale': 1,
      });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        rows,
        { yPercent: 12, opacity: 0, '--rule-scale': 0 },
        {
          yPercent: 0,
          opacity: 1,
          '--rule-scale': 1,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: list,
            start: 'top 82%',
            once: true,
          },
        }
      );
    }, list);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="service"
      ref={sectionRef}
      className="relative bg-espresso py-24 sm:py-32 lg:py-40"
    >
      {/* Right-aligned masked heading */}
      <div
        ref={headingRef}
        className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 mb-12 sm:mb-16 text-right"
      >
        <h2 className="text-[clamp(2.75rem,8.5vw,7.5rem)] font-black uppercase tracking-tighter leading-[0.92] text-gradient-editorial">
          <span className="block overflow-hidden">
            <span data-mask-line className="block">
              WHAT I
            </span>
          </span>
          <span className="block overflow-hidden">
            <span data-mask-line className="block">
              CAN DO
            </span>
          </span>
        </h2>
      </div>

      {/* Full-bleed accordion list */}
      <div ref={listRef} className="w-full border-t border-cream/20">
        {SITE_CONTENT.services.map((service, idx) => {
          const isOpen = openIndex === idx;
          const panelId = `service-panel-${service.index}`;
          const triggerId = `service-trigger-${service.index}`;

          return (
            <div
              key={service.index}
              data-service-row
              onMouseEnter={() => setOpenIndex(idx)}
              className="relative transition-colors duration-500 ease-primary hover:bg-cream/[0.02]"
            >
              <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 py-6 sm:py-9">
                <div className="grid grid-cols-1 md:grid-cols-[1fr_1.15fr] gap-4 md:gap-12 items-start">
                  {/* Left: index + title (+ mobile arrow) */}
                  <div className="flex items-start justify-between gap-4">
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(idx)}
                      onFocus={() => setOpenIndex(idx)}
                      className="group flex items-baseline gap-4 sm:gap-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel focus-visible:ring-offset-4 focus-visible:ring-offset-espresso rounded-sm"
                    >
                      <span className="font-mono tabular-nums text-xs sm:text-sm text-caramel shrink-0">
                        {service.index}
                      </span>
                      <span
                        className={`text-xl sm:text-2xl lg:text-3xl font-black uppercase tracking-tight transition-colors duration-500 ease-primary ${
                          isOpen
                            ? 'text-cream'
                            : 'text-cream/85 group-hover:text-cream'
                        }`}
                      >
                        {service.title}
                      </span>
                    </button>

                    {/* Mobile arrow beside title */}
                    <button
                      type="button"
                      aria-label={`Toggle ${service.title}`}
                      onClick={() => setOpenIndex(idx)}
                      className="md:hidden shrink-0 p-1 text-cream/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel rounded-sm"
                    >
                      <ArrowUpRightIcon
                        className={`h-5 w-5 transition-all duration-500 ease-primary ${
                          isOpen
                            ? 'rotate-45 text-caramel'
                            : 'rotate-0 text-cream/65'
                        }`}
                      />
                    </button>
                  </div>

                  {/* Right: description + optional VIEW PROJECTS + desktop arrow + expanded bullets */}
                  <div className="flex items-start justify-between gap-6">
                    <div className="flex-1 min-w-0">
                      <p
                        className={`text-sm sm:text-base leading-relaxed transition-colors duration-500 ease-primary ${
                          isOpen ? 'text-cream' : 'text-cream/65'
                        }`}
                      >
                        {service.description}
                      </p>

                      {service.showViewProjects && (
                        <div className="mt-5">
                          <a
                            href="#project"
                            className="inline-flex items-center gap-2.5 bg-caramel px-4 py-2.5 text-xs font-bold uppercase tracking-[0.18em] text-espresso-darker transition-colors duration-300 hover:bg-accent-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel focus-visible:ring-offset-4 focus-visible:ring-offset-espresso"
                          >
                            <span
                              aria-hidden="true"
                              className="h-2 w-2 border-l border-t border-b border-espresso-darker"
                            />
                            <span>VIEW PROJECTS</span>
                            <span
                              aria-hidden="true"
                              className="h-2 w-2 border-r border-t border-b border-espresso-darker"
                            />
                          </a>
                        </div>
                      )}

                      {/* Expanded bullets */}
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        className={`overflow-hidden transition-all duration-500 ease-primary ${
                          isOpen
                            ? 'max-h-60 opacity-100 mt-5'
                            : 'max-h-0 opacity-0 mt-0'
                        }`}
                      >
                        <ul className="space-y-2">
                          {service.bullets.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex items-center gap-3 text-sm text-cream/85"
                            >
                              <span
                                aria-hidden="true"
                                className="h-1.5 w-1.5 bg-caramel shrink-0"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Desktop arrow */}
                    <button
                      type="button"
                      aria-label={`Expand ${service.title}`}
                      onClick={() => setOpenIndex(idx)}
                      className="hidden md:inline-flex shrink-0 p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel rounded-sm"
                    >
                      <ArrowUpRightIcon
                        className={`h-6 w-6 transition-all duration-500 ease-primary ${
                          isOpen
                            ? 'rotate-45 text-caramel'
                            : 'rotate-0 text-cream/65'
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </div>

              {/* Animated bottom divider */}
              <div
                aria-hidden="true"
                className="service-rule h-px w-full bg-cream/20"
              />
            </div>
          );
        })}
      </div>
    </section>
  );
};
