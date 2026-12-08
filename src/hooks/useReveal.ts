import { RefObject, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from './useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface RevealOptions {
  selector?: string;
  y?: number;
  x?: number;
  duration?: number;
  stagger?: number;
  start?: string;
}

export function useReveal(
  containerRef: RefObject<HTMLElement | null>,
  options: RevealOptions = {}
) {
  const reducedMotion = useReducedMotion();
  const {
    selector = '[data-reveal]',
    y = 36,
    x = 0,
    duration = 0.85,
    stagger = 0.1,
    start = 'top 84%',
  } = options;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const targets = container.querySelectorAll<HTMLElement>(selector);
    if (targets.length === 0) return;

    if (reducedMotion) {
      gsap.set(targets, { clearProps: 'transform,opacity' });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from(targets, {
        y,
        x,
        opacity: 0,
        duration,
        stagger,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: container,
          start,
          once: true,
        },
      });
    }, container);

    return () => ctx.revert();
  }, [containerRef, selector, y, x, duration, stagger, start, reducedMotion]);
}

export function useMaskedLineReveal(
  containerRef: RefObject<HTMLElement | null>,
  selector = '[data-mask-line]',
  start = 'top 85%'
) {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const lines = container.querySelectorAll<HTMLElement>(selector);
    if (lines.length === 0) return;

    if (reducedMotion) {
      gsap.set(lines, { yPercent: 0, clearProps: 'transform' });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lines,
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: 0.9,
          stagger: 0.11,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: container,
            start,
            once: true,
          },
        }
      );
    }, container);

    return () => ctx.revert();
  }, [containerRef, selector, start, reducedMotion]);
}
