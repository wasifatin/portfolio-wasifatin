import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { SITE_CONTENT } from '../content';
import { useInViewport } from '../hooks/useInViewport';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { ArrowUpRightIcon } from './Icons';

interface MosaicTile {
  tx: number;
  ty: number;
  sx: number;
  sy: number;
  size: number;
  imgIdx: number;
  srcX: number;
  srcY: number;
  srcSize: number;
  fallbackColor: string;
  delay: number;
  rotStart: number;
}

const LOGICAL_WIDTH = 2560;
const LOGICAL_HEIGHT = 1279;

const PALETTE_SWATCHES = [
  '#FFF8F0',
  '#D0A27A',
  '#C08552',
  '#8C5A3C',
  '#6C4434',
];

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export const Hero: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const portRef = useRef<HTMLSpanElement>(null);
  const folioRef = useRef<HTMLSpanElement>(null);
  const taglineRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  const reducedMotion = useReducedMotion();
  const inViewport = useInViewport(sectionRef, '100px');
  const inViewportRef = useRef(inViewport);
  inViewportRef.current = inViewport;

  // GSAP intro choreography for split title + tagline + CTAs
  useEffect(() => {
    const port = portRef.current;
    const folio = folioRef.current;
    const tagline = taglineRef.current;
    const cta = ctaRef.current;
    if (!port || !folio || !tagline || !cta) return;

    if (reducedMotion) {
      gsap.set([port, folio, tagline, cta], {
        clearProps: 'transform,opacity',
      });
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        port,
        { x: -150, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.95, clearProps: 'transform' },
        0.15
      )
        .fromTo(
          folio,
          { x: 150, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.95, clearProps: 'transform' },
          0.15
        )
        .fromTo(
          [tagline, cta],
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.1,
            clearProps: 'transform',
          },
          0.85
        );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  // Portrait mosaic canvas (cutout or FATIN text fallback)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let cancelled = false;
    let rafId = 0;

    const buildMosaic = async () => {
      const coverUrls = SITE_CONTENT.projects.map((p) => p.coverImage);
      const [cutoutImg, ...loadedCovers] = await Promise.all([
        loadImage(SITE_CONTENT.media.heroCutout),
        ...coverUrls.map((url) => loadImage(url)),
      ]);

      if (cancelled) return;

      const validCovers = loadedCovers.filter(
        (img): img is HTMLImageElement => img !== null
      );

      // Prepare offscreen silhouette mask
      const maskCanvas = document.createElement('canvas');
      maskCanvas.width = LOGICAL_WIDTH;
      maskCanvas.height = LOGICAL_HEIGHT;
      const maskCtx = maskCanvas.getContext('2d');
      if (!maskCtx) return;

      const isMobile = window.innerWidth < 768;

      if (cutoutImg && cutoutImg.naturalWidth > 0) {
        // Framed cleanly below navbar and centered so corners stay open
        const heightFactor = isMobile ? 0.85 : 1.02;
        const targetHeight = LOGICAL_HEIGHT * heightFactor;
        const aspect = cutoutImg.naturalWidth / cutoutImg.naturalHeight;
        const targetWidth = targetHeight * aspect;
        const drawX = (LOGICAL_WIDTH - targetWidth) / 2;
        const drawY = isMobile
          ? LOGICAL_HEIGHT * 0.04
          : LOGICAL_HEIGHT * 0.03;
        maskCtx.drawImage(cutoutImg, drawX, drawY, targetWidth, targetHeight);
      } else {
        // Fallback: assemble tiles into the letters "FATIN"
        maskCtx.fillStyle = '#FFF8F0';
        maskCtx.textAlign = 'center';
        maskCtx.textBaseline = 'middle';
        const fontSize = isMobile ? 420 : 520;
        maskCtx.font = `900 ${fontSize}px Inter, system-ui, sans-serif`;
        maskCtx.fillText('FATIN', LOGICAL_WIDTH / 2, LOGICAL_HEIGHT * 0.42);
      }

      const imageData = maskCtx.getImageData(
        0,
        0,
        LOGICAL_WIDTH,
        LOGICAL_HEIGHT
      ).data;

      const step = isMobile ? 22 : 18;
      const tileSize = step - 3;
      const tiles: MosaicTile[] = [];

      // Deterministic PRNG for consistent visual structure
      let seed = 4219;
      const rand = () => {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
      };

      for (let y = 0; y < LOGICAL_HEIGHT; y += step) {
        for (let x = 0; x < LOGICAL_WIDTH; x += step) {
          const sampleX = Math.min(LOGICAL_WIDTH - 1, x + Math.floor(step / 2));
          const sampleY = Math.min(
            LOGICAL_HEIGHT - 1,
            y + Math.floor(step / 2)
          );
          const idx = (sampleY * LOGICAL_WIDTH + sampleX) * 4;
          const alpha = imageData[idx + 3];

          if (alpha > 110) {
            const imgIdx =
              validCovers.length > 0
                ? Math.floor(rand() * validCovers.length)
                : -1;
            const cover = imgIdx >= 0 ? validCovers[imgIdx] : null;
            const srcSize = cover
              ? Math.max(
                  16,
                  Math.floor(
                    Math.min(cover.naturalWidth, cover.naturalHeight) * 0.08
                  )
                )
              : 16;
            const srcX = cover
              ? Math.floor(rand() * Math.max(1, cover.naturalWidth - srcSize))
              : 0;
            const srcY = cover
              ? Math.floor(rand() * Math.max(1, cover.naturalHeight - srcSize))
              : 0;

            const angle = rand() * Math.PI * 2;
            const radius = 500 + rand() * 1100;
            const swatchIndex =
              (Math.floor(y / step) + Math.floor(x / step)) %
              PALETTE_SWATCHES.length;

            tiles.push({
              tx: x,
              ty: y,
              sx: x + Math.cos(angle) * radius,
              sy: y + Math.sin(angle) * radius,
              size: tileSize,
              imgIdx,
              srcX,
              srcY,
              srcSize,
              fallbackColor: PALETTE_SWATCHES[swatchIndex],
              delay: rand() * 0.35,
              rotStart: (rand() - 0.5) * 1.6,
            });
          }
        }
      }

      const drawFrame = (progress: number) => {
        ctx.clearRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';

        const hasCutout = Boolean(cutoutImg && cutoutImg.naturalWidth > 0);
        const crossfade =
          hasCutout && progress > 0.65
            ? Math.min(1, (progress - 0.65) / 0.35)
            : 0;
        const smooth = crossfade * crossfade * (3 - 2 * crossfade);
        // Fade tiles out completely as the crisp portrait cross-fades in so zero square edge pixels poke out
        const tileFade = hasCutout ? 1 - smooth : 1;

        if (tileFade > 0.005) {
          for (let i = 0; i < tiles.length; i += 1) {
            const tile = tiles[i];
            const localP = Math.max(
              0,
              Math.min(1, (progress - tile.delay) / (1 - tile.delay))
            );
            // Cubic out easing matching primary motion language
            const eased = 1 - Math.pow(1 - localP, 3);

            const cx = tile.sx + (tile.tx - tile.sx) * eased;
            const cy = tile.sy + (tile.ty - tile.sy) * eased;
            const rot = tile.rotStart * (1 - eased);
            const scale = 0.45 + 0.55 * eased;
            const drawSize = tile.size * scale;
            const half = drawSize / 2;

            ctx.save();
            ctx.globalAlpha = (0.25 + 0.72 * eased) * tileFade;
            ctx.translate(cx + tile.size / 2, cy + tile.size / 2);
            if (rot !== 0) ctx.rotate(rot);

            if (hasCutout) {
              // Render the actual portrait pixel tile so Fatin's photo assembles visibly
              ctx.drawImage(
                maskCanvas,
                tile.tx,
                tile.ty,
                tile.size,
                tile.size,
                -half,
                -half,
                drawSize,
                drawSize
              );
              // Blend a subtle micro-texture from the three project covers
              if (tile.imgIdx >= 0 && validCovers[tile.imgIdx]) {
                const cover = validCovers[tile.imgIdx];
                ctx.globalAlpha *= 0.16;
                ctx.drawImage(
                  cover,
                  tile.srcX,
                  tile.srcY,
                  tile.srcSize,
                  tile.srcSize,
                  -half,
                  -half,
                  drawSize,
                  drawSize
                );
              }
            } else if (tile.imgIdx >= 0 && validCovers[tile.imgIdx]) {
              const cover = validCovers[tile.imgIdx];
              ctx.drawImage(
                cover,
                tile.srcX,
                tile.srcY,
                tile.srcSize,
                tile.srcSize,
                -half,
                -half,
                drawSize,
                drawSize
              );
              ctx.fillStyle = 'rgba(75, 46, 43, 0.28)';
              ctx.fillRect(-half, -half, drawSize, drawSize);
            } else {
              ctx.fillStyle = tile.fallbackColor;
              ctx.fillRect(-half, -half, drawSize, drawSize);
            }

            ctx.restore();
          }
        }

        // In the final formed phase, smoothly cross-fade the crisp portrait over the assembled tiles
        if (hasCutout && smooth > 0) {
          ctx.save();
          ctx.globalAlpha = smooth;
          ctx.drawImage(maskCanvas, 0, 0);
          ctx.restore();
        }
      };

      if (reducedMotion) {
        drawFrame(1);
        return;
      }

      const durationMs = 1550;
      const startTime = performance.now();

      const tick = (now: number) => {
        if (cancelled) return;
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / durationMs);

        if (inViewportRef.current || progress >= 1) {
          drawFrame(progress);
        }

        if (progress < 1) {
          rafId = window.requestAnimationFrame(tick);
        }
      };

      rafId = window.requestAnimationFrame(tick);
    };

    buildMosaic();

    return () => {
      cancelled = true;
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden flex flex-col justify-end"
      style={{
        background: 'radial-gradient(circle, #6C4434 0%, #4B2E2B 80%)',
      }}
    >
      {/* Espresso-darker subtle blurred overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-espresso-darker/40 backdrop-blur-[2px]"
      />

      {/* Full-section portrait mosaic canvas */}
      <canvas
        ref={canvasRef}
        width={LOGICAL_WIDTH}
        height={LOGICAL_HEIGHT}
        role="img"
        aria-label="Portrait of Fatin Sharhad"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-90"
      />

      {/* Bottom gradient scrim for crisp corner legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-espresso-darker/80 via-espresso-darker/30 to-transparent"
      />

      {/* Foreground editorial content anchored low (~74% viewport height) with corner controls */}
      <div className="relative z-10 w-full px-5 sm:px-8 lg:px-10 pb-5 sm:pb-7 pt-[50vh]">
        <h1 className="sr-only">
          {SITE_CONTENT.identity.name} — {SITE_CONTENT.identity.roleLine}
        </h1>

        {/* Giant split title */}
        <div
          aria-hidden="true"
          className="mx-auto max-w-[1600px] flex flex-wrap items-baseline justify-center gap-x-[2.2vw] select-none text-center"
        >
          <span
            ref={portRef}
            className="inline-block text-[11.5vw] md:text-[6.5rem] lg:text-[8.5rem] xl:text-[10.5rem] font-black uppercase tracking-tighter leading-[0.88] text-gradient-editorial"
          >
            {SITE_CONTENT.identity.logoFirst}
          </span>
          <span
            ref={folioRef}
            className="inline-block text-[11.5vw] md:text-[6.5rem] lg:text-[8.5rem] xl:text-[10.5rem] font-black uppercase tracking-tighter leading-[0.88] text-gradient-editorial"
          >
            {SITE_CONTENT.identity.logoLast}
          </span>
        </div>

        {/* Bottom corners: tagline bottom-left, CTA bottom-right */}
        <div className="mt-5 sm:mt-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div
            ref={taglineRef}
            className="space-y-1 max-w-xs sm:max-w-sm rounded-2xl bg-espresso-darker/45 sm:bg-transparent backdrop-blur-sm sm:backdrop-blur-none px-3.5 py-2.5 sm:p-0 border border-cream/10 sm:border-0"
          >
            <p className="text-xl sm:text-2xl lg:text-3xl tracking-tight text-cream">
              <strong className="font-black">
                {SITE_CONTENT.identity.heroRoleBold}
              </strong>{' '}
              <span className="font-serif italic font-light text-caramel">
                {SITE_CONTENT.identity.heroRoleItalic}
              </span>
            </p>
            <p className="font-mono text-[11px] sm:text-xs tracking-wider text-cream/80">
              {SITE_CONTENT.identity.heroMeta}
            </p>
          </div>

          <div
            ref={ctaRef}
            className="flex items-center gap-3 self-end"
          >
            <a
              href="#contact"
              aria-label="Scroll to contact section"
              className="group inline-flex h-12 w-12 items-center justify-center rounded-full border border-cream/20 bg-cream/5 backdrop-blur-md text-cream transition-all duration-500 ease-primary hover:border-caramel hover:bg-caramel hover:text-espresso-darker focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel focus-visible:ring-offset-4 focus-visible:ring-offset-espresso"
            >
              <ArrowUpRightIcon className="h-5 w-5 transition-transform duration-500 ease-primary group-hover:rotate-45" />
            </a>
            <a
              href="#contact"
              className="inline-flex h-12 items-center rounded-full border border-cream/20 bg-cream/5 backdrop-blur-md px-6 text-xs font-semibold uppercase tracking-[0.2em] text-cream transition-all duration-500 ease-primary hover:border-caramel hover:bg-caramel hover:text-espresso-darker focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel focus-visible:ring-offset-4 focus-visible:ring-offset-espresso"
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
