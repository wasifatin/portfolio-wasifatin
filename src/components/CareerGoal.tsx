import React, { useRef } from 'react';
import { SITE_CONTENT } from '../content';
import { useMaskedLineReveal } from '../hooks/useReveal';

export const CareerGoal: React.FC = () => {
  const headerRef = useRef<HTMLDivElement>(null);

  useMaskedLineReveal(headerRef, '[data-mask-line]');

  const { statement, pillars } = SITE_CONTENT.careerGoal;

  return (
    <section
      id="career-goal"
      className="relative bg-espresso py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-20 items-center">
          {/* Left column: masked editorial heading */}
          <div ref={headerRef}>
            <h2 className="text-[clamp(2.75rem,7vw,6.25rem)] font-black uppercase tracking-tighter leading-[1.06] text-cream">
              <span className="block overflow-hidden pb-3">
                <span data-mask-line className="block">
                  Career{' '}
                  <span className="font-serif italic font-light lowercase text-caramel">
                    goal
                  </span>
                </span>
              </span>
            </h2>
          </div>

          {/* Right column: glass card */}
          <div className="rounded-3xl border border-cream/10 bg-cream/5 backdrop-blur-md p-6 sm:p-10 lg:p-12 transition-colors duration-500 ease-primary hover:border-caramel/40 hover:bg-cream/[0.08] shadow-espresso-lg space-y-6">
            <div className="rounded-2xl border border-caramel/35 bg-caramel/10 p-5 sm:p-7">
              <p className="text-[10px] uppercase tracking-[0.26em] text-accent-soft mb-3">
                AI &amp; Machine Learning
              </p>
              <p className="text-base sm:text-lg lg:text-xl font-light leading-[1.75] text-cream/90">
                {statement}
              </p>
            </div>

            <ul
              aria-label="Core focus areas"
              className="flex flex-wrap gap-2.5"
            >
              {pillars.map((item) => (
                <li
                  key={item}
                  className="inline-flex items-center gap-2 rounded-full border border-cream/15 bg-cream/[0.04] px-3.5 py-1.5 font-mono text-xs text-cream/80"
                >
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-caramel"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
