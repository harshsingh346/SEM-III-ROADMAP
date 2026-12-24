import { useEffect, useRef } from 'react';

interface WinterSnowfallProps {
  enabled: boolean;
  isDark: boolean;
}

interface Snowflake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  driftAmp: number;
  driftSpeed: number;
  driftPhase: number;
  opacity: number;
  layer: 0 | 1 | 2;
}

function createFlake(width: number, height: number, scatterY: boolean): Snowflake {
  const roll = Math.random();
  const layer: 0 | 1 | 2 = roll < 0.56 ? 0 : roll < 0.88 ? 1 : 2;

  const radius =
    layer === 0
      ? 0.9 + Math.random() * 0.9
      : layer === 1
        ? 1.7 + Math.random() * 1.2
        : 2.8 + Math.random() * 1.6;

  const speedY =
    layer === 0
      ? 18 + Math.random() * 14
      : layer === 1
        ? 30 + Math.random() * 20
        : 46 + Math.random() * 24;

  const opacity =
    layer === 0
      ? 0.25 + Math.random() * 0.2
      : layer === 1
        ? 0.45 + Math.random() * 0.25
        : 0.65 + Math.random() * 0.25;

  return {
    x: Math.random() * width,
    y: scatterY ? Math.random() * height : -radius - Math.random() * 32,
    radius,
    speedY,
    driftAmp: layer === 0 ? 10 + Math.random() * 10 : layer === 1 ? 18 + Math.random() * 16 : 26 + Math.random() * 22,
    driftSpeed: 0.45 + Math.random() * 0.65,
    driftPhase: Math.random() * Math.PI * 2,
    opacity,
    layer,
  };
}

function getFlakeCount(width: number): number {
  return Math.max(38, Math.min(105, Math.round(width / 15)));
}

export function WinterSnowfall({ enabled, isDark }: WinterSnowfallProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDarkRef = useRef(isDark);
  isDarkRef.current = isDark;

  useEffect(() => {
    if (!enabled) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let flakes: Snowflake[] = [];
    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = getFlakeCount(width);
      if (flakes.length === 0) {
        flakes = Array.from({ length: targetCount }, () => createFlake(width, height, true));
      } else if (flakes.length < targetCount) {
        const extra = Array.from({ length: targetCount - flakes.length }, () =>
          createFlake(width, height, true)
        );
        flakes = flakes.concat(extra);
      } else if (flakes.length > targetCount) {
        flakes = flakes.slice(0, targetCount);
      }
    };

    const drawFrame = (timeSec: number) => {
      ctx.clearRect(0, 0, width, height);
      const dark = isDarkRef.current;

      for (let i = 0; i < flakes.length; i += 1) {
        const flake = flakes[i];
        const swayX = Math.sin(timeSec * flake.driftSpeed + flake.driftPhase) * flake.driftAmp * 0.25;
        const px = flake.x + swayX;
        const py = flake.y;

        if (flake.layer === 2) {
          const halo = ctx.createRadialGradient(px, py, 0, px, py, flake.radius * 2.1);
          if (dark) {
            halo.addColorStop(0, `rgba(235, 244, 255, ${flake.opacity})`);
            halo.addColorStop(0.42, `rgba(191, 219, 254, ${flake.opacity * 0.42})`);
            halo.addColorStop(1, 'rgba(191, 219, 254, 0)');
          } else {
            halo.addColorStop(0, `rgba(100, 130, 185, ${flake.opacity * 0.55})`);
            halo.addColorStop(0.45, `rgba(148, 175, 220, ${flake.opacity * 0.22})`);
            halo.addColorStop(1, 'rgba(148, 175, 220, 0)');
          }
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(px, py, flake.radius * 2.1, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = dark
            ? `rgba(226, 238, 255, ${flake.opacity})`
            : `rgba(110, 138, 188, ${flake.opacity * 0.55})`;
          ctx.beginPath();
          ctx.arc(px, py, flake.radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const tick = (now: number) => {
      if (document.hidden) {
        lastTime = now;
        rafId = window.requestAnimationFrame(tick);
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      for (let i = 0; i < flakes.length; i += 1) {
        const flake = flakes[i];
        flake.y += flake.speedY * dt;
        flake.x += Math.sin(elapsed * flake.driftSpeed * 0.65 + flake.driftPhase) * flake.driftAmp * 0.45 * dt;

        if (flake.x < -16) flake.x = width + 14;
        if (flake.x > width + 16) flake.x = -14;

        if (flake.y - flake.radius * 2 > height) {
          flakes[i] = createFlake(width, height, false);
        }
      }

      drawFrame(elapsed);
      rafId = window.requestAnimationFrame(tick);
    };

    resize();
    drawFrame(0);

    window.addEventListener('resize', resize);

    if (!prefersReducedMotion) {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [enabled]);

  if (!enabled) {
    return null;
  }

  return (
    <canvas
      ref={canvasRef}
      data-testid="winter-snowfall"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40"
    />
  );
}
