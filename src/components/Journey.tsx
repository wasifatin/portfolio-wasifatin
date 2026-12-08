import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SITE_CONTENT } from '../content';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { ArrowUpRightIcon, CodeforcesLogo } from './Icons';

gsap.registerPlugin(ScrollTrigger);

const TOTAL_STOPS = SITE_CONTENT.journey.stops.length;
const TOTAL_CARDS = TOTAL_STOPS + 1;

export const Journey: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const shelfViewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);

  const reducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isPinnedMode, setIsPinnedMode] = useState(false);

  // Set up pinned horizontal shelf on desktop (non-touch & no reduced-motion)
  useEffect(() => {
    const section = sectionRef.current;
    const viewport = shelfViewportRef.current;
    const track = trackRef.current;
    if (!section || !viewport || !track) return;

    const checkDesktopPin = () => {
      const coarse = window.matchMedia('(pointer: coarse)').matches;
      return window.innerWidth >= 1024 && !coarse && !reducedMotion;
    };

    let ctx: gsap.Context | null = null;

    const setup = () => {
      if (ctx) {
        ctx.revert();
        ctx = null;
      }
      triggerRef.current = null;
      gsap.set(track, { clearProps: 'transform' });

      const shouldPin = checkDesktopPin();
      setIsPinnedMode(shouldPin);

      if (!shouldPin) {
        return;
      }

      ctx = gsap.context(() => {
        const getTravelDistance = () =>
          Math.max(0, track.scrollWidth - viewport.clientWidth);

        const tween = gsap.to(track, {
          x: () => -getTravelDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            pin: true,
            scrub: 0.6,
            start: 'top top',
            end: () => `+=${Math.round(window.innerHeight * 1.5)}`,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const p = self.progress;
              setProgress(p);
              const nextIdx = Math.min(
                TOTAL_CARDS - 1,
                Math.max(0, Math.round(p * (TOTAL_CARDS - 1)))
              );
              setActiveIndex(nextIdx);
            },
          },
        });

        triggerRef.current = tween.scrollTrigger ?? null;
      }, section);

      ScrollTrigger.refresh();
    };

    setup();
    window.addEventListener('resize', setup);

    return () => {
      window.removeEventListener('resize', setup);
      if (ctx) ctx.revert();
    };
  }, [reducedMotion]);

  // Native swipe tracking when not pinned (mobile / touch / reduced motion)
  const handleShelfScroll = () => {
    if (isPinnedMode) return;
    const viewport = shelfViewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const maxScroll = Math.max(1, viewport.scrollWidth - viewport.clientWidth);
    const p = Math.min(1, Math.max(0, viewport.scrollLeft / maxScroll));
    setProgress(p);

    const cardNodes = track.querySelectorAll<HTMLElement>('[data-journey-card]');
    if (cardNodes.length === 0) return;

    const center = viewport.scrollLeft + viewport.clientWidth / 2;
    let closestIdx = 0;
    let closestDist = Infinity;

    cardNodes.forEach((card, idx) => {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const dist = Math.abs(center - cardCenter);
      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = idx;
      }
    });

    setActiveIndex(closestIdx);
  };

  const goToCard = (idx: number) => {
    const clamped = Math.min(TOTAL_CARDS - 1, Math.max(0, idx));

    if (isPinnedMode && triggerRef.current) {
      const st = triggerRef.current;
      const ratio = clamped / (TOTAL_CARDS - 1);
      const targetY = st.start + (st.end - st.start) * ratio;
      window.scrollTo({
        top: targetY,
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
      return;
    }

    const viewport = shelfViewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;
    const card = track.querySelectorAll<HTMLElement>('[data-journey-card]')[
      clamped
    ];
    if (!card) return;
    viewport.scrollTo({
      left: card.offsetLeft,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
    setActiveIndex(clamped);
  };

  const displayStopCounter = `${Math.min(activeIndex + 1, TOTAL_STOPS)} / ${TOTAL_STOPS}`;

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative bg-espresso min-h-screen lg:h-screen flex items-center overflow-hidden py-16 lg:py-0"
    >
      <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12 flex flex-col lg:flex-row gap-8 lg:gap-12 items-start lg:items-center">
        {/* Left panel */}
        <div className="relative z-10 w-full lg:w-[300px] xl:w-[340px] shrink-0 space-y-5 bg-espresso">
          <div className="border-t-2 border-cream/80 pt-5 space-y-3">
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-[1.02] text-cream">
              {SITE_CONTENT.journey.heading}
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-cream/65">
              {SITE_CONTENT.journey.subtitle}
            </p>
          </div>

          <div className="rounded-3xl border border-cream/10 bg-cream/5 backdrop-blur-md p-5 space-y-3">
            <a
              href="#project"
              className="flex w-full items-center justify-center rounded-full bg-caramel px-5 py-3 text-xs font-bold uppercase tracking-[0.18em] text-espresso-darker shadow-caramel-glow transition-colors duration-300 hover:bg-accent-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel focus-visible:ring-offset-4 focus-visible:ring-offset-espresso"
            >
              View my work
            </a>
            <a
              href={`mailto:${SITE_CONTENT.identity.email}`}
              className="flex w-full items-center justify-center rounded-full border border-cream/25 px-5 py-3 text-xs font-bold uppercase tracking-[0.18em] text-cream transition-colors duration-300 hover:border-cream hover:bg-cream hover:text-espresso-darker focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel focus-visible:ring-offset-4 focus-visible:ring-offset-espresso"
            >
              Email me
            </a>
          </div>

          {/* Progress rail */}
          <div className="pt-2 space-y-2">
            <div className="flex items-center justify-between gap-3">
              <span className="text-[10px] uppercase tracking-[0.24em] text-cream/60">
                Scroll = timeline
              </span>
              <span className="font-mono tabular-nums text-[11px] text-cream/70">
                P {progress.toFixed(2)}
              </span>
            </div>
            <div
              aria-hidden="true"
              className="relative h-px w-full bg-cream/15 overflow-hidden"
            >
              <div
                style={{ transform: `scaleX(${progress})` }}
                className="h-full w-full origin-left bg-caramel"
              />
            </div>
          </div>
        </div>

        {/* Right shelf */}
        <div className="w-full min-w-0 flex-1 flex flex-col gap-6">
          <div
            ref={shelfViewportRef}
            onScroll={handleShelfScroll}
            style={
              isPinnedMode
                ? {
                    WebkitMaskImage:
                      'linear-gradient(to right, transparent 0%, black 64px, black calc(100% - 24px), transparent 100%)',
                    maskImage:
                      'linear-gradient(to right, transparent 0%, black 64px, black calc(100% - 24px), transparent 100%)',
                  }
                : undefined
            }
            className={`w-full py-4 ${
              isPinnedMode
                ? 'overflow-x-hidden'
                : 'overflow-x-auto snap-x snap-mandatory no-scrollbar pb-3'
            }`}
          >
            <div
              ref={trackRef}
              className="flex items-center gap-5 sm:gap-6 w-max pl-4 lg:pl-16 pr-8"
            >
              {SITE_CONTENT.journey.stops.map((stop, idx) => {
                const distance = Math.abs(idx - activeIndex);
                const isActive = distance === 0;
                const isAdjacent = distance === 1;

                const stateClasses = isActive
                  ? 'scale-100 opacity-100 border-2 border-caramel/55'
                  : isAdjacent
                    ? 'scale-90 opacity-50 border border-cream/10'
                    : 'scale-[0.81] opacity-25 border border-cream/10';

                return (
                  <article
                    key={`${stop.giant}-${stop.title}`}
                    data-journey-card
                    onClick={() => goToCard(idx)}
                    className={`snap-start shrink-0 relative cursor-pointer w-[min(74vw,300px)] lg:w-[min(360px,calc((100svh-390px)*0.5625))] lg:min-w-[230px] aspect-[9/16] rounded-3xl bg-espresso-deep journey-grid p-6 sm:p-7 flex flex-col justify-between overflow-hidden transition-all duration-[320ms] ease-shelf shadow-espresso-lg ${stateClasses}`}
                  >
                    {stop.image && (
                      <>
                        <img
                          src={stop.image}
                          alt={stop.title}
                          loading="lazy"
                          decoding="async"
                          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-top"
                        />
                        <div
                          aria-hidden="true"
                          style={{
                            background:
                              'linear-gradient(to bottom, rgba(46, 29, 27, 0.72) 0%, rgba(46, 29, 27, 0.14) 38%, rgba(46, 29, 27, 0.52) 66%, rgba(46, 29, 27, 0.94) 100%)',
                          }}
                          className="pointer-events-none absolute inset-0"
                        />
                      </>
                    )}

                    <div className="relative z-10">
                      <p className="font-black tracking-tighter leading-none text-gradient-editorial text-[clamp(2.5rem,5vw,4.25rem)] drop-shadow-[0_4px_12px_rgba(46,29,27,0.7)]">
                        {stop.giant}
                      </p>
                    </div>

                    <div className="relative z-10 space-y-3">
                      <span className="inline-block rounded-full bg-espresso-darker/75 backdrop-blur-sm border border-caramel/50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-accent-soft">
                        {stop.badge}
                      </span>
                      <h3 className="text-lg sm:text-xl font-bold leading-snug text-cream">
                        {stop.title}
                      </h3>
                      {stop.meta.trim() !== '' && (
                        <p className="font-mono text-xs leading-relaxed text-cream/85">
                          {stop.meta}
                        </p>
                      )}
                    </div>
                  </article>
                );
              })}

              {/* End-card */}
              {(() => {
                const endIdx = TOTAL_STOPS;
                const distance = Math.abs(endIdx - activeIndex);
                const isActive = distance === 0;
                const isAdjacent = distance === 1;

                const stateClasses = isActive
                  ? 'scale-100 opacity-100 border-2 border-caramel/55'
                  : isAdjacent
                    ? 'scale-90 opacity-50 border border-espresso-darker/20'
                    : 'scale-[0.81] opacity-25 border border-espresso-darker/20';

                return (
                  <article
                    data-journey-card
                    style={{
                      backgroundImage:
                        'linear-gradient(160deg, #FFF8F0 0%, #C08552 100%)',
                    }}
                    className={`snap-start shrink-0 relative w-[min(74vw,300px)] lg:w-[min(360px,calc((100svh-390px)*0.5625))] lg:min-w-[230px] aspect-[9/16] rounded-3xl overflow-hidden p-6 sm:p-7 flex flex-col justify-between transition-all duration-[320ms] ease-shelf shadow-espresso-lg ${stateClasses}`}
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 journey-grid-dark"
                    />
                    <div className="relative z-10 flex items-center justify-between gap-2">
                      <span className="inline-block rounded-full border border-espresso-darker/30 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-espresso-darker">
                        Next
                      </span>
                    </div>

                    <div className="relative z-10 space-y-3.5">
                      <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight leading-[1.02] text-espresso-darker">
                        {SITE_CONTENT.journey.endCard.title}
                      </h3>
                      <p className="font-mono text-[11px] font-medium text-espresso-darker/80 leading-relaxed">
                        {SITE_CONTENT.journey.endCard.subtitle}
                      </p>
                      <a
                        href={SITE_CONTENT.journey.endCard.ctaHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-2 rounded-full bg-espresso-darker px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-cream transition-colors duration-300 hover:bg-espresso focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-espresso-darker focus-visible:ring-offset-2 focus-visible:ring-offset-caramel"
                      >
                        <CodeforcesLogo className="h-4 w-4 text-caramel" />
                        <span>{SITE_CONTENT.journey.endCard.ctaLabel}</span>
                        <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-500 ease-primary group-hover:rotate-45" />
                      </a>
                    </div>
                  </article>
                );
              })()}
            </div>
          </div>

          {/* Shelf footer */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            <div className="flex items-center gap-2" role="tablist" aria-label="Journey timeline stops">
              {SITE_CONTENT.journey.stops.map((stop, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={stop.title}
                    type="button"
                    aria-label={`Go to ${stop.title}`}
                    aria-current={isActive ? 'step' : undefined}
                    onClick={() => goToCard(idx)}
                    className={`h-[3px] rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel focus-visible:ring-offset-4 focus-visible:ring-offset-espresso ${
                      isActive ? 'w-5 bg-cream' : 'w-2 bg-cream/25 hover:bg-cream/50'
                    }`}
                  />
                );
              })}
              <button
                type="button"
                aria-label={`Go to ${SITE_CONTENT.journey.endCard.title}`}
                aria-current={activeIndex === TOTAL_STOPS ? 'step' : undefined}
                onClick={() => goToCard(TOTAL_STOPS)}
                className={`h-[3px] rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel focus-visible:ring-offset-4 focus-visible:ring-offset-espresso ${
                  activeIndex === TOTAL_STOPS
                    ? 'w-5 bg-caramel'
                    : 'w-2 bg-cream/25 hover:bg-cream/50'
                }`}
              />
            </div>

            <p className="font-mono text-[11px] text-accent-soft">
              ↓ Scroll to move through the timeline
            </p>

            <span className="font-mono tabular-nums text-xs text-cream/75">
              {displayStopCounter}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
