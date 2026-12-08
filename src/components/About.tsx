import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SITE_CONTENT } from '../content';
import { useInViewport } from '../hooks/useInViewport';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export const About: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const introWordRef = useRef<HTMLHeadingElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);

  const reducedMotion = useReducedMotion();
  const stripInView = useInViewport(stripRef, '150px');

  useEffect(() => {
    const section = sectionRef.current;
    const introWord = introWordRef.current;
    const card = cardRef.current;
    if (!section || !introWord || !card) return;

    if (reducedMotion) {
      gsap.set([introWord, card], { clearProps: 'transform,opacity' });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from(introWord, {
        y: 100,
        opacity: 0,
        duration: 0.95,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from(card, {
        y: 44,
        opacity: 0,
        duration: 0.9,
        delay: 0.12,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  const allStackItems = SITE_CONTENT.stackRows.flatMap((row) => row.items);

  return (
    <section id="about" ref={sectionRef} className="relative bg-espresso">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 py-24 sm:py-32 lg:py-40">
        <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-10 lg:gap-24 items-start">
          {/* Left column */}
          <div>
            <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-cream/60 mb-3">
              About me
            </p>
            <h2
              ref={introWordRef}
              className="text-[5.5rem] sm:text-[8rem] lg:text-[10.5rem] xl:text-[13rem] font-black uppercase tracking-tighter leading-[0.88] text-gradient-editorial"
            >
              Intro
            </h2>
          </div>

          {/* Right column: glass card */}
          <div
            ref={cardRef}
            className="rounded-3xl border border-cream/10 bg-cream/5 backdrop-blur-md p-6 sm:p-10 lg:p-12 transition-colors duration-500 ease-primary hover:bg-cream/[0.08] shadow-espresso-lg"
          >
            <p className="text-lg sm:text-xl font-light leading-[1.7] text-cream/85">
              {SITE_CONTENT.about.paragraph}
            </p>
            <p className="mt-8 font-serif italic font-light text-2xl sm:text-3xl text-caramel">
              &ldquo;{SITE_CONTENT.identity.motto}&rdquo;
            </p>
          </div>
        </div>
      </div>

      {/* Full-bleed "The stack" strip */}
      <div
        ref={stripRef}
        className={`relative w-full bg-espresso-deep py-14 sm:py-20 overflow-hidden ${
          !stripInView || reducedMotion ? 'marquee-paused' : ''
        }`}
      >
        {/* Top hairline gradient rule */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cream/20 to-transparent"
        />

        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 mb-8 sm:mb-10 flex items-center gap-4">
          <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-cream/60 shrink-0">
            The stack
          </span>
          <span
            aria-hidden="true"
            className="h-px flex-1 bg-gradient-to-r from-cream/20 to-transparent"
          />
        </div>

        {/* Visually hidden semantic list of all stack items */}
        <ul className="sr-only">
          {allStackItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        {/* Four marquee rows */}
        <div aria-hidden="true" className="space-y-3.5 sm:space-y-4">
          {SITE_CONTENT.stackRows.map((row) => (
            <div key={row.label} className="flex overflow-hidden">
              <div
                style={
                  {
                    '--marquee-duration': `${row.durationSeconds}s`,
                  } as React.CSSProperties
                }
                className={`flex shrink-0 items-center gap-3 sm:gap-4 ${
                  row.reversed
                    ? 'animate-marquee-right'
                    : 'animate-marquee-left'
                }`}
              >
                {[0, 1].map((dupIndex) => (
                  <div
                    key={dupIndex}
                    className="flex shrink-0 items-center gap-3 sm:gap-4 pr-3 sm:pr-4"
                  >
                    {row.items.map((chip) => (
                      <span
                        key={`${dupIndex}-${chip}`}
                        className="inline-flex items-center gap-2.5 rounded-full border border-cream/10 bg-cream/[0.04] px-4 py-2 text-[13px] sm:text-[15px] font-medium text-cream/80 transition-all duration-300 hover:border-cream/30 hover:bg-cream/[0.09] hover:text-cream whitespace-nowrap"
                      >
                        <span className="h-1 w-1 rounded-full bg-cream/30" />
                        {chip}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
