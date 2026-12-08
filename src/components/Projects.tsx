import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SITE_CONTENT, type ProjectItem } from '../content';
import { useMaskedLineReveal } from '../hooks/useReveal';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { ArrowUpRightIcon, GitHubIcon } from './Icons';

gsap.registerPlugin(ScrollTrigger);

interface ProjectRowProps {
  project: ProjectItem;
  reversed: boolean;
}

const ProjectRow: React.FC<ProjectRowProps> = ({ project, reversed }) => {
  const rowRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const parallaxImgRef = useRef<HTMLImageElement>(null);
  const textColRef = useRef<HTMLDivElement>(null);
  const [imgFailed, setImgFailed] = useState(false);

  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const row = rowRef.current;
    const media = mediaRef.current;
    const img = parallaxImgRef.current;
    const textCol = textColRef.current;
    if (!row || !media || !textCol) return;

    const textItems = textCol.querySelectorAll<HTMLElement>('[data-proj-item]');

    if (reducedMotion) {
      gsap.set([media, ...Array.from(textItems)], {
        clearProps: 'transform,opacity',
      });
      if (img) gsap.set(img, { clearProps: 'transform' });
      return;
    }

    const ctx = gsap.context(() => {
      // Media block slides in from x ∓48px
      gsap.from(media, {
        x: reversed ? 48 : -48,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: row,
          start: 'top 82%',
          once: true,
        },
      });

      // Text elements reveal one by one
      gsap.from(textItems, {
        y: 32,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: row,
          start: 'top 80%',
          once: true,
        },
      });

      // Scroll parallax on the 112% tall image
      if (img) {
        gsap.fromTo(
          img,
          { yPercent: -4 },
          {
            yPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: media,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }
    }, row);

    return () => ctx.revert();
  }, [reversed, reducedMotion]);

  return (
    <article
      ref={rowRef}
      className={`flex flex-col ${
        reversed ? 'lg:flex-row-reverse' : 'lg:flex-row'
      } gap-10 lg:gap-16 items-center`}
    >
      {/* Media 6/12 */}
      <div
        ref={mediaRef}
        className="w-full lg:w-6/12 aspect-[16/10] rounded-3xl overflow-hidden bg-espresso-darker border border-cream/10 shadow-espresso-lg group relative"
      >
        {!imgFailed ? (
          <div className="relative w-full h-[112%] -top-[6%]">
            <img
              ref={parallaxImgRef}
              src={project.coverImage}
              alt={`${project.titleMain}${
                project.accentSpace ? ' ' : ''
              }${project.titleAccent} preview`}
              loading="lazy"
              decoding="async"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover opacity-90 transition-all duration-700 ease-primary group-hover:opacity-100 group-hover:scale-105"
            />
          </div>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-espresso-darker p-8 text-center">
            <span className="font-mono tabular-nums text-xs uppercase tracking-[0.28em] text-caramel/70 mb-2">
              {project.index}
            </span>
            <p className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-cream/25">
              {project.titleMain}
              {project.accentSpace ? ' ' : ''}
              <span className="font-serif italic font-light lowercase text-caramel/45">
                {project.titleAccent}
              </span>
            </p>
          </div>
        )}
      </div>

      {/* Text 5/12 */}
      <div ref={textColRef} className="w-full lg:w-5/12 space-y-5">
        <div data-proj-item className="flex flex-wrap items-center gap-3">
          <span className="font-mono tabular-nums text-sm text-caramel">
            {project.index}
          </span>
          {project.status.trim() !== '' && (
            <span className="rounded-full border border-cream/20 px-3 py-1 font-mono text-[11px] text-cream/80">
              {project.status}
            </span>
          )}
        </div>

        <h3
          data-proj-item
          className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tighter leading-[0.95] text-cream"
        >
          {project.titleMain}
          {project.accentSpace ? ' ' : ''}
          <em className="font-serif italic font-light lowercase text-caramel">
            {project.titleAccent}
          </em>
        </h3>

        <p
          data-proj-item
          className="font-serif italic text-xl sm:text-2xl text-accent-soft"
        >
          &ldquo;{project.tagline}&rdquo;
        </p>

        <p
          data-proj-item
          className="text-sm sm:text-base leading-relaxed text-cream/65"
        >
          {project.description}
        </p>

        {/* Tech chips */}
        <ul
          data-proj-item
          aria-label="Technologies used"
          className="flex flex-wrap gap-2 pt-1"
        >
          {project.tech.map((item) => (
            <li
              key={item}
              className="rounded-full border border-cream/10 px-3 py-1 font-mono text-[11px] text-cream/60"
            >
              {item}
            </li>
          ))}
        </ul>

        {/* Action pills */}
        <div data-proj-item className="flex flex-wrap items-center gap-3 pt-2">
          {project.liveUrl.trim() !== '' && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-caramel px-5 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-espresso-darker transition-colors duration-300 hover:bg-accent-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel focus-visible:ring-offset-4 focus-visible:ring-offset-espresso"
            >
              <span>Live demo</span>
              <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-500 ease-primary group-hover:rotate-45" />
            </a>
          )}

          {project.githubUrl.trim() !== '' && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-cream/25 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cream transition-colors duration-300 hover:border-cream hover:bg-cream hover:text-espresso-darker focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel focus-visible:ring-offset-4 focus-visible:ring-offset-espresso"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export const Projects: React.FC = () => {
  const headerRef = useRef<HTMLDivElement>(null);

  useMaskedLineReveal(headerRef, '[data-mask-line]');

  return (
    <section
      id="project"
      className="relative bg-espresso py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        {/* Section header */}
        <div
          ref={headerRef}
          className="mb-16 sm:mb-24 lg:mb-28 flex flex-col lg:flex-row lg:items-end justify-between gap-8"
        >
          <h2 className="text-[clamp(2.75rem,7.5vw,6.75rem)] font-black uppercase tracking-tighter leading-[0.94] text-cream">
            <span className="block overflow-hidden">
              <span data-mask-line className="block">
                Selected{' '}
                <span className="font-serif italic font-light lowercase text-caramel">
                  work
                </span>
              </span>
            </span>
          </h2>

          <div className="max-w-md space-y-5">
            <p className="text-sm sm:text-base leading-relaxed text-cream/65">
              {SITE_CONTENT.projectsIntro}
            </p>
            {SITE_CONTENT.identity.github.trim() !== '' && (
              <a
                href={SITE_CONTENT.identity.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-caramel px-5 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-espresso-darker transition-colors duration-300 hover:bg-accent-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel focus-visible:ring-offset-4 focus-visible:ring-offset-espresso"
              >
                <span>All repositories</span>
                <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-500 ease-primary group-hover:rotate-45" />
              </a>
            )}
          </div>
        </div>

        {/* Three alternating rows */}
        <div className="flex flex-col gap-24 lg:gap-40">
          {SITE_CONTENT.projects.map((project, idx) => (
            <ProjectRow
              key={project.index}
              project={project}
              reversed={idx % 2 === 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
