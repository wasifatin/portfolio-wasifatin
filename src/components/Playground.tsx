import React, { useCallback, useEffect, useRef, useState } from 'react';
import { SITE_CONTENT } from '../content';
import { useInViewport } from '../hooks/useInViewport';

const CANVAS_W = 1280;
const CANVAS_H = 720;

// 5-row bitmap glyphs for "HELLO" and "WORLD"
const GLYPHS: Record<string, string[]> = {
  H: ['1001', '1001', '1111', '1001', '1001'],
  E: ['1111', '1000', '1110', '1000', '1111'],
  L: ['1000', '1000', '1000', '1000', '1111'],
  O: ['0110', '1001', '1001', '1001', '0110'],
  W: ['10001', '10001', '10101', '11011', '10001'],
  R: ['1110', '1001', '1110', '1010', '1001'],
  D: ['1110', '1001', '1001', '1001', '1110'],
};

const ROW_COLORS = [
  '#FFF8F0', // cream
  '#FFF8F0',
  '#D0A27A', // accent-soft
  '#C08552', // caramel
  '#8C5A3C', // brown
];

interface Brick {
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
  alive: boolean;
}

type GameStatus = 'Ready' | 'Playing' | 'Cleared' | 'Game over';

function buildWordBricks(): Brick[] {
  const words = ['HELLO', 'WORLD'];
  const bricks: Brick[] = [];
  const cellW = 30;
  const cellH = 20;
  const gapX = 5;
  const gapY = 6;
  const letterGap = 24;
  const wordGapY = 34;
  const startY = 82;

  words.forEach((word, wordIdx) => {
    const letters = word.split('').map((ch) => GLYPHS[ch]);
    const totalWordWidth = letters.reduce((acc, glyph, i) => {
      const cols = glyph[0].length;
      const w = cols * cellW + (cols - 1) * gapX;
      return acc + w + (i < letters.length - 1 ? letterGap : 0);
    }, 0);

    let cursorX = (CANVAS_W - totalWordWidth) / 2;
    const baseRowY =
      startY + wordIdx * (5 * (cellH + gapY) + wordGapY);

    letters.forEach((glyph) => {
      const cols = glyph[0].length;
      for (let r = 0; r < glyph.length; r += 1) {
        for (let c = 0; c < cols; c += 1) {
          if (glyph[r][c] === '1') {
            bricks.push({
              x: cursorX + c * (cellW + gapX),
              y: baseRowY + r * (cellH + gapY),
              w: cellW,
              h: cellH,
              color: ROW_COLORS[r] ?? '#C08552',
              alive: true,
            });
          }
        }
      }
      cursorX += cols * cellW + (cols - 1) * gapX + letterGap;
    });
  });

  return bricks;
}

export const Playground: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const inViewport = useInViewport(sectionRef, '150px');
  const inViewportRef = useRef(inViewport);
  inViewportRef.current = inViewport;

  const [status, setStatus] = useState<GameStatus>('Ready');
  const statusRef = useRef<GameStatus>('Ready');
  const setStatusSynced = useCallback((next: GameStatus) => {
    statusRef.current = next;
    setStatus(next);
  }, []);

  const stateRef = useRef({
    paddleX: CANVAS_W / 2 - 90,
    paddleW: 180,
    paddleH: 16,
    paddleY: CANVAS_H - 46,
    ballX: CANVAS_W / 2,
    ballY: CANVAS_H - 64,
    ballVX: 3.8,
    ballVY: -4.4,
    ballR: 7,
    bricks: buildWordBricks(),
    keys: { left: false, right: false },
  });

  const resetGame = useCallback(
    (launchImmediately: boolean) => {
      const s = stateRef.current;
      s.bricks = buildWordBricks();
      s.paddleX = CANVAS_W / 2 - s.paddleW / 2;
      s.ballX = CANVAS_W / 2;
      s.ballY = s.paddleY - s.ballR - 2;
      s.ballVX = (Math.random() > 0.5 ? 1 : -1) * 3.8;
      s.ballVY = -4.4;
      setStatusSynced(launchImmediately ? 'Playing' : 'Ready');
    },
    [setStatusSynced]
  );

  const handleLaunchOrReset = useCallback(() => {
    if (statusRef.current === 'Ready') {
      setStatusSynced('Playing');
    } else if (
      statusRef.current === 'Game over' ||
      statusRef.current === 'Cleared'
    ) {
      resetGame(true);
    } else {
      resetGame(false);
    }
  }, [resetGame, setStatusSynced]);

  // Main render & physics loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let lastTime = performance.now();

    const draw = () => {
      const s = stateRef.current;

      // Backdrop espresso-darker
      ctx.fillStyle = '#2E1D1B';
      ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

      // Subtle hairline grid
      ctx.strokeStyle = 'rgba(255, 248, 240, 0.04)';
      ctx.lineWidth = 1;
      for (let x = 0; x < CANVAS_W; x += 64) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, CANVAS_H);
        ctx.stroke();
      }
      for (let y = 0; y < CANVAS_H; y += 64) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(CANVAS_W, y);
        ctx.stroke();
      }

      // Bricks
      for (let i = 0; i < s.bricks.length; i += 1) {
        const b = s.bricks[i];
        if (!b.alive) continue;
        ctx.fillStyle = b.color;
        ctx.beginPath();
        ctx.roundRect(b.x, b.y, b.w, b.h, 4);
        ctx.fill();
      }

      // Paddle (caramel)
      ctx.fillStyle = '#C08552';
      ctx.beginPath();
      ctx.roundRect(s.paddleX, s.paddleY, s.paddleW, s.paddleH, 8);
      ctx.fill();

      // Ball (cream)
      ctx.fillStyle = '#FFF8F0';
      ctx.beginPath();
      ctx.arc(s.ballX, s.ballY, s.ballR, 0, Math.PI * 2);
      ctx.fill();

      // Subtle center prompt when idle/ended
      if (statusRef.current !== 'Playing') {
        ctx.fillStyle = 'rgba(255, 248, 240, 0.72)';
        ctx.font = '500 18px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        const label =
          statusRef.current === 'Ready'
            ? 'Press Space or Play to launch'
            : statusRef.current === 'Cleared'
              ? 'Cleared — press Play to go again'
              : 'Game over — press Play to try again';
        ctx.fillText(label, CANVAS_W / 2, CANVAS_H - 110);
      }
    };

    const step = (now: number) => {
      const dt = Math.min(0.04, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      // Normalize speed to 60Hz so 120Hz/144Hz monitors don't double ball velocity
      const frameScale = dt * 60;
      const s = stateRef.current;

      if (inViewportRef.current) {
        // Paddle keyboard movement
        const paddleSpeed = 9.5 * frameScale;
        if (s.keys.left) {
          s.paddleX = Math.max(16, s.paddleX - paddleSpeed);
        }
        if (s.keys.right) {
          s.paddleX = Math.min(
            CANVAS_W - s.paddleW - 16,
            s.paddleX + paddleSpeed
          );
        }

        if (statusRef.current === 'Ready') {
          s.ballX = s.paddleX + s.paddleW / 2;
          s.ballY = s.paddleY - s.ballR - 2;
        } else if (statusRef.current === 'Playing') {
          s.ballX += s.ballVX * frameScale;
          s.ballY += s.ballVY * frameScale;

          // Wall collisions
          if (s.ballX - s.ballR <= 0) {
            s.ballX = s.ballR;
            s.ballVX = Math.abs(s.ballVX);
          } else if (s.ballX + s.ballR >= CANVAS_W) {
            s.ballX = CANVAS_W - s.ballR;
            s.ballVX = -Math.abs(s.ballVX);
          }

          if (s.ballY - s.ballR <= 0) {
            s.ballY = s.ballR;
            s.ballVY = Math.abs(s.ballVY);
          }

          // Paddle collision
          if (
            s.ballVY > 0 &&
            s.ballY + s.ballR >= s.paddleY &&
            s.ballY - s.ballR <= s.paddleY + s.paddleH &&
            s.ballX >= s.paddleX - s.ballR &&
            s.ballX <= s.paddleX + s.paddleW + s.ballR
          ) {
            const hitRatio =
              (s.ballX - (s.paddleX + s.paddleW / 2)) / (s.paddleW / 2);
            const clamped = Math.max(-1, Math.min(1, hitRatio));
            const speed = Math.hypot(s.ballVX, s.ballVY);
            const angle = clamped * (Math.PI / 3);
            s.ballVX = speed * Math.sin(angle);
            s.ballVY = -Math.abs(speed * Math.cos(angle));
            s.ballY = s.paddleY - s.ballR - 1;
          }

          // Brick collisions
          let remaining = 0;
          for (let i = 0; i < s.bricks.length; i += 1) {
            const b = s.bricks[i];
            if (!b.alive) continue;

            const closestX = Math.max(b.x, Math.min(s.ballX, b.x + b.w));
            const closestY = Math.max(b.y, Math.min(s.ballY, b.y + b.h));
            const dx = s.ballX - closestX;
            const dy = s.ballY - closestY;

            if (dx * dx + dy * dy <= s.ballR * s.ballR) {
              b.alive = false;
              if (Math.abs(dx) > Math.abs(dy)) {
                s.ballVX = -s.ballVX;
              } else {
                s.ballVY = -s.ballVY;
              }
            } else {
              remaining += 1;
            }
          }

          if (remaining === 0) {
            setStatusSynced('Cleared');
          } else if (s.ballY - s.ballR > CANVAS_H) {
            setStatusSynced('Game over');
          }
        }

        draw();
      }

      rafId = window.requestAnimationFrame(step);
    };

    draw();
    rafId = window.requestAnimationFrame(step);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [setStatusSynced]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
      e.preventDefault();
      stateRef.current.keys.left = true;
    } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
      e.preventDefault();
      stateRef.current.keys.right = true;
    } else if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      if (statusRef.current !== 'Playing') {
        handleLaunchOrReset();
      }
    }
  };

  const handleKeyUp = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
      stateRef.current.keys.left = false;
    } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
      stateRef.current.keys.right = false;
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / rect.width) * CANVAS_W;
    const s = stateRef.current;
    s.paddleX = Math.max(
      16,
      Math.min(CANVAS_W - s.paddleW - 16, relX - s.paddleW / 2)
    );
  };

  return (
    <section
      id="play"
      ref={sectionRef}
      className="relative bg-espresso py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <h2 className="sr-only">Brick Breaker Playground</h2>

        <div className="mb-8 text-center">
          <p className="inline-block border-b border-caramel pb-1.5 font-serif italic font-light text-xl sm:text-2xl text-cream/90">
            &ldquo;{SITE_CONTENT.identity.motto}&rdquo;
          </p>
        </div>

        <div
          role="application"
          aria-roledescription="brick breaker"
          aria-label="Brick breaker game where bricks spell Hello World. Use left and right arrow keys or pointer to move the paddle, and Space or Play to launch the ball."
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onKeyUp={handleKeyUp}
          className="relative w-full aspect-[5/6] sm:aspect-[4/3] lg:aspect-video rounded-3xl overflow-hidden border border-cream/10 bg-espresso-darker shadow-espresso-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel focus-visible:ring-offset-4 focus-visible:ring-offset-espresso"
        >
          <canvas
            ref={canvasRef}
            width={CANVAS_W}
            height={CANVAS_H}
            onPointerMove={handlePointerMove}
            onClick={() => {
              if (statusRef.current !== 'Playing') {
                handleLaunchOrReset();
              }
            }}
            className="h-full w-full block cursor-crosshair touch-pan-y"
          />

          <div aria-live="polite" className="sr-only">
            {status}
          </div>

          <button
            type="button"
            onClick={handleLaunchOrReset}
            className="absolute bottom-4 right-4 rounded-full border border-caramel/50 bg-espresso-darker px-5 py-2 font-mono text-xs uppercase tracking-[0.18em] text-accent-soft transition-colors duration-300 hover:bg-caramel hover:text-espresso-darker focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel focus-visible:ring-offset-2 focus-visible:ring-offset-espresso-darker"
          >
            {status === 'Playing' ? 'Reset' : 'Play'}
          </button>
        </div>
      </div>
    </section>
  );
};
