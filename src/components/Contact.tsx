import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SITE_CONTENT } from '../content';
import { useInViewport } from '../hooks/useInViewport';
import { useReducedMotion } from '../hooks/useReducedMotion';
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  FacebookIcon,
  GitHubIcon,
  GlobeIcon,
  InstagramIcon,
  LinkedInIcon,
} from './Icons';

gsap.registerPlugin(ScrollTrigger);

export const Contact: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const [videoFailed, setVideoFailed] = useState(false);
  const reducedMotion = useReducedMotion();
  const inViewport = useInViewport(sectionRef, '100px');

  // Pause background video when off-screen or reduced motion is enabled
  useEffect(() => {
    const video = videoRef.current;
    if (!video || videoFailed) return;

    if (reducedMotion || !inViewport) {
      video.pause();
    } else {
      video.play().catch(() => {
        // Autoplay may be blocked by browser policy; keep fallback ready
      });
    }
  }, [inViewport, reducedMotion, videoFailed]);

  // Row text reveal sliding up from a mask (translateY(105%) -> 0)
  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const lines = card.querySelectorAll<HTMLElement>('[data-contact-reveal]');
    if (lines.length === 0) return;

    if (reducedMotion) {
      gsap.set(lines, { yPercent: 0, clearProps: 'transform' });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lines,
        { yPercent: 105 },
        {
          yPercent: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: card,
            start: 'top 82%',
            once: true,
          },
        }
      );
    }, card);

    return () => ctx.revert();
  }, [reducedMotion]);

  const { identity, contact, media } = SITE_CONTENT;

  const elsewhereLinks = [
    {
      label: 'GitHub',
      url: identity.github,
      icon: <GitHubIcon className="h-4 w-4" />,
    },
    {
      label: 'LinkedIn',
      url: identity.linkedin,
      icon: <LinkedInIcon className="h-4 w-4" />,
    },
    {
      label: 'Instagram',
      url: identity.instagram,
      icon: <InstagramIcon className="h-4 w-4" />,
    },
    {
      label: 'Facebook',
      url: identity.facebook,
      icon: <FacebookIcon className="h-4 w-4" />,
    },
    {
      label: 'Portfolio',
      url: identity.portfolioDomain,
      icon: <GlobeIcon className="h-4 w-4" />,
    },
  ].filter((item) => item.url.trim() !== '');

  return (
    <section
      id="contact"
      ref={sectionRef}
      style={{ clipPath: 'inset(0)' }}
      className="relative min-h-screen flex items-center py-24 sm:py-32"
    >
      {/* Fixed-position, full-viewport background video or animated espresso gradient fallback */}
      {!videoFailed ? (
        <video
          ref={videoRef}
          src={media.contactLoopVideo}
          muted
          autoPlay={!reducedMotion}
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          onError={() => setVideoFailed(true)}
          className="fixed inset-0 h-full w-full object-cover pointer-events-none"
        />
      ) : (
        <div
          aria-hidden="true"
          className="fixed inset-0 contact-fallback-bg pointer-events-none"
        />
      )}

      {/* Espresso-darker overlays */}
      <div
        aria-hidden="true"
        className="fixed inset-0 bg-espresso-darker/70 pointer-events-none"
      />
      <div
        aria-hidden="true"
        style={{
          background:
            'linear-gradient(to bottom, rgba(46, 29, 27, 0.6) 0%, transparent 50%, rgba(46, 29, 27, 0.85) 100%)',
        }}
        className="fixed inset-0 pointer-events-none"
      />

      {/* Foreground content */}
      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-3 rounded-full border border-cream/15 bg-cream/[0.06] backdrop-blur-md px-4 py-2">
              <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                <span className="animate-halo absolute inline-flex h-full w-full rounded-full bg-emerald-400/75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>
              <span className="text-xs font-medium tracking-wide text-cream/90">
                {contact.badge}
              </span>
            </div>

            <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tighter leading-[0.95] text-cream">
              {contact.heading}
            </h2>

            <p className="max-w-lg text-base sm:text-lg leading-relaxed text-cream/75">
              {contact.paragraph}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={`mailto:${identity.email}`}
                className="group inline-flex items-center gap-2 rounded-full bg-caramel px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] text-espresso-darker transition-colors duration-300 hover:bg-accent-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel focus-visible:ring-offset-4 focus-visible:ring-offset-espresso"
              >
                <span>Send an email</span>
                <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-500 ease-primary group-hover:rotate-45" />
              </a>

              {identity.github.trim() !== '' && (
                <a
                  href={identity.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-cream/25 px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] text-cream transition-colors duration-300 hover:border-cream hover:bg-cream hover:text-espresso-darker focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel focus-visible:ring-offset-4 focus-visible:ring-offset-espresso"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>View GitHub</span>
                </a>
              )}
            </div>
          </div>

          {/* Right column: glass contact card */}
          <div className="lg:col-span-6">
            <div
              ref={cardRef}
              className="rounded-3xl border border-cream/10 bg-cream/[0.06] backdrop-blur-xl shadow-espresso-lg divide-y divide-cream/10 overflow-hidden"
            >
              {/* Email row */}
              {identity.email.trim() !== '' && (
                <a
                  href={`mailto:${identity.email}`}
                  className="group flex items-center justify-between gap-4 p-6 sm:p-8 transition-colors duration-300 hover:bg-cream/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-caramel"
                >
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-[0.28em] text-cream/60 mb-1.5">
                      Email
                    </p>
                    <div className="overflow-hidden">
                      <p
                        data-contact-reveal
                        className="text-base sm:text-lg font-medium text-cream break-all"
                      >
                        {identity.email}
                      </p>
                    </div>
                  </div>
                  <ArrowRightIcon className="h-5 w-5 shrink-0 text-caramel opacity-0 -translate-x-2 transition-all duration-300 ease-primary group-hover:opacity-100 group-hover:translate-x-0" />
                </a>
              )}

              {/* Phone row (hidden when empty) */}
              {identity.phone.trim() !== '' && (
                <a
                  href={`tel:${identity.phone}`}
                  className="group flex items-center justify-between gap-4 p-6 sm:p-8 transition-colors duration-300 hover:bg-cream/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-caramel"
                >
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-[0.28em] text-cream/60 mb-1.5">
                      Phone
                    </p>
                    <div className="overflow-hidden">
                      <p
                        data-contact-reveal
                        className="text-base sm:text-lg font-medium text-cream"
                      >
                        {identity.phone}
                      </p>
                    </div>
                  </div>
                  <ArrowRightIcon className="h-5 w-5 shrink-0 text-caramel opacity-0 -translate-x-2 transition-all duration-300 ease-primary group-hover:opacity-100 group-hover:translate-x-0" />
                </a>
              )}

              {/* Based in row */}
              {identity.location.trim() !== '' && (
                <div className="group flex items-center justify-between gap-4 p-6 sm:p-8 transition-colors duration-300 hover:bg-cream/[0.06]">
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-[0.28em] text-cream/60 mb-1.5">
                      Based in
                    </p>
                    <div className="overflow-hidden">
                      <p
                        data-contact-reveal
                        className="text-base sm:text-lg font-medium text-cream"
                      >
                        {identity.location}
                      </p>
                    </div>
                  </div>
                  <ArrowRightIcon className="h-5 w-5 shrink-0 text-caramel opacity-0 -translate-x-2 transition-all duration-300 ease-primary group-hover:opacity-100 group-hover:translate-x-0" />
                </div>
              )}

              {/* Elsewhere row (hidden if no links exist) */}
              {elsewhereLinks.length > 0 && (
                <div className="group flex items-center justify-between gap-4 p-6 sm:p-8 transition-colors duration-300 hover:bg-cream/[0.06]">
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] uppercase tracking-[0.28em] text-cream/60 mb-2.5">
                      Elsewhere
                    </p>
                    <div className="overflow-hidden">
                      <div
                        data-contact-reveal
                        className="flex flex-wrap items-center gap-3"
                      >
                        {elsewhereLinks.map((item) => (
                          <a
                            key={item.label}
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={item.label}
                            className="inline-flex items-center gap-2 rounded-full border border-cream/15 bg-cream/[0.04] px-3.5 py-2 text-xs font-medium text-cream/85 transition-colors duration-300 hover:border-caramel hover:text-caramel focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel"
                          >
                            {item.icon}
                            <span>{item.label}</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                  <ArrowRightIcon className="h-5 w-5 shrink-0 text-caramel opacity-0 -translate-x-2 transition-all duration-300 ease-primary group-hover:opacity-100 group-hover:translate-x-0" />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
