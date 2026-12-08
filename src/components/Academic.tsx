import React, { useRef } from 'react';
import { SITE_CONTENT, type AcademicItem } from '../content';
import { useMaskedLineReveal, useReveal } from '../hooks/useReveal';

export const Academic: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useMaskedLineReveal(headerRef, '[data-mask-line]');
  useReveal(gridRef, { selector: '[data-academic-card]', y: 32, stagger: 0.12 });

  const items: readonly AcademicItem[] = SITE_CONTENT.academic.items.filter(
    (item) =>
      item.level.trim() !== '' ||
      item.institution.trim() !== '' ||
      item.meta.trim() !== ''
  );

  if (items.length === 0) {
    return null;
  }

  return (
    <section
      id="academic"
      ref={sectionRef}
      className="relative bg-espresso py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <div ref={headerRef} className="mb-12 sm:mb-16">
          <h2 className="text-[clamp(2.5rem,7vw,6.25rem)] font-black uppercase tracking-tighter leading-[1.05] text-cream">
            <span className="block overflow-hidden pb-3">
              <span data-mask-line className="block">
                Academic{' '}
                <span className="font-serif italic font-light lowercase text-caramel">
                  qualification
                </span>
              </span>
            </span>
          </h2>
        </div>

        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch"
        >
          {items.map((item) => (
            <article
              key={`${item.level}-${item.institution}`}
              data-academic-card
              className="rounded-3xl border border-cream/10 bg-cream/5 backdrop-blur-md p-6 sm:p-8 transition-colors duration-500 ease-primary hover:border-caramel/40 shadow-espresso-lg flex flex-col"
            >
              <div className="flex items-center justify-between gap-3 mb-5">
                <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-accent-soft">
                  Education
                </p>

                {item.current && (
                  <span className="inline-flex items-center gap-2 rounded-full border border-caramel/40 bg-caramel/15 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-accent-soft">
                    <span className="relative flex h-2 w-2" aria-hidden="true">
                      <span className="animate-halo absolute inline-flex h-full w-full rounded-full bg-caramel/75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-caramel" />
                    </span>
                    <span>Currently studying</span>
                  </span>
                )}
              </div>

              <div className="flex-1 rounded-2xl border border-caramel/35 bg-caramel/10 p-4 sm:p-5 flex flex-col justify-between gap-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    {item.level.trim() !== '' && (
                      <p className="text-[10px] uppercase tracking-[0.24em] text-accent-soft mb-1.5">
                        {item.level}
                      </p>
                    )}
                    {item.institution.trim() !== '' && (
                      <h3 className="text-lg sm:text-xl font-bold text-cream leading-snug">
                        {item.institution}
                      </h3>
                    )}
                  </div>

                  {item.logo && (
                    <div className="h-14 w-14 sm:h-16 sm:w-16 shrink-0 rounded-2xl border border-cream/15 bg-espresso-darker/40 p-1.5 flex items-center justify-center">
                      <img
                        src={item.logo}
                        alt={`${item.institution} logo`}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-contain"
                      />
                    </div>
                  )}
                </div>

                {item.meta.trim() !== '' && (
                  <p className="font-mono tabular-nums text-xs text-cream/80 leading-relaxed">
                    {item.meta}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
