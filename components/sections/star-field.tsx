"use client";

import { useEffect, useRef } from "react";

import { usePrefersReducedMotion } from "@/lib/reduced-motion";

/**
 * Parallax starfield on a 2D canvas.
 *
 * This replaced a react-three-fiber point cloud that cost ~740 KB of three.js
 * and drei to draw white dots. Same idea, three depth layers instead of one,
 * and it costs a few kilobytes.
 */

type Star = {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  /** Radians per ms, drives the twinkle. */
  twinkleRate: number;
  twinklePhase: number;
  /** Pixels per second downward; further layers drift slower. */
  drift: number;
  tint: string;
};

/** Nearest layer is sparse, bright and fast; far layer is dense, dim and slow. */
const LAYERS = [
  { share: 0.16, radius: [1.1, 1.9], alpha: [0.65, 1], drift: 7.5 },
  { share: 0.32, radius: [0.7, 1.2], alpha: [0.4, 0.75], drift: 4 },
  { share: 0.52, radius: [0.4, 0.8], alpha: [0.2, 0.5], drift: 1.8 },
] as const;

/** Mostly white, with occasional nebula colour so it reads as space not static. */
const TINTS = ["255,255,255", "255,255,255", "255,255,255", "216,180,254", "165,243,252"];

/** One star per this many CSS pixels of viewport, capped so huge displays stay sane. */
const AREA_PER_STAR = 2600;
const MAX_STARS = 520;

const random = (min: number, max: number) => min + Math.random() * (max - min);

function createStars(width: number, height: number): Star[] {
  const total = Math.min(MAX_STARS, Math.round((width * height) / AREA_PER_STAR));
  const stars: Star[] = [];

  for (const layer of LAYERS) {
    const count = Math.round(total * layer.share);

    for (let i = 0; i < count; i += 1) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: random(layer.radius[0], layer.radius[1]),
        alpha: random(layer.alpha[0], layer.alpha[1]),
        twinkleRate: random(0.0004, 0.0016),
        twinklePhase: Math.random() * Math.PI * 2,
        drift: layer.drift,
        tint: TINTS[Math.floor(Math.random() * TINTS.length)]!,
      });
    }
  }

  return stars;
}

export const StarField = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d", { alpha: true });
    if (!context) return;

    let stars: Star[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let lastTime = performance.now();
    let running = true;

    const resize = () => {
      // Cap DPR at 2: past that the extra pixels cost real time and nobody
      // can see the difference on a field of 1px dots.
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nextWidth = canvas.clientWidth;
      const nextHeight = canvas.clientHeight;
      if (nextWidth === width && nextHeight === height) return;

      canvas.width = Math.round(nextWidth * dpr);
      canvas.height = Math.round(nextHeight * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Mobile browsers change the viewport height as the address bar shows
      // and hides during scroll. Reseeding then makes every star jump, so a
      // height-only change just stretches the existing field to fit.
      if (nextWidth === width && stars.length > 0) {
        const scale = nextHeight / height;
        for (const star of stars) star.y *= scale;
      } else {
        stars = createStars(nextWidth, nextHeight);
      }

      width = nextWidth;
      height = nextHeight;
    };

    const draw = (time: number) => {
      const delta = Math.min(time - lastTime, 64); // clamp after a background tab
      lastTime = time;

      context.clearRect(0, 0, width, height);

      for (const star of stars) {
        if (!reducedMotion) {
          star.y += (star.drift * delta) / 1000;
          if (star.y - star.radius > height) {
            star.y = -star.radius;
            star.x = Math.random() * width;
          }
        }

        const twinkle = reducedMotion
          ? 1
          : 0.75 + 0.25 * Math.sin(star.twinklePhase + time * star.twinkleRate);

        context.beginPath();
        context.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        context.fillStyle = `rgba(${star.tint},${(star.alpha * twinkle).toFixed(3)})`;
        context.fill();
      }

      if (running && !reducedMotion) frame = requestAnimationFrame(draw);
    };

    const start = () => {
      if (frame) cancelAnimationFrame(frame);
      lastTime = performance.now();
      frame = requestAnimationFrame(draw);
    };

    // A canvas nobody can see should not be burning battery.
    const onVisibility = () => {
      running = !document.hidden;
      if (running && !reducedMotion) start();
      else if (frame) cancelAnimationFrame(frame);
    };

    resize();
    if (reducedMotion) draw(performance.now());
    else start();

    const observer = new ResizeObserver(() => {
      resize();
      if (reducedMotion) draw(performance.now());
    });
    observer.observe(canvas);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      running = false;
      if (frame) cancelAnimationFrame(frame);
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reducedMotion]);

  return (
    // h-lvh: sized to the largest viewport, so the mobile address bar showing
    // and hiding during scroll doesn't resize the backdrop.
    <div
      className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-lvh h-screen overflow-hidden bg-void"
      aria-hidden
    >
      {/* Nebula glows are static, so CSS gradients are cheaper than painting them. */}
      <div className="absolute -left-1/4 top-[-10%] h-[70lvh] w-[70lvh] rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.16),transparent_65%)] blur-3xl" />
      <div className="absolute -right-1/4 top-[25%] h-[60lvh] w-[60lvh] rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.10),transparent_65%)] blur-3xl" />
      <div className="absolute bottom-[-15%] left-1/4 h-[55lvh] w-[55lvh] rounded-full bg-[radial-gradient(circle,rgba(217,70,239,0.10),transparent_65%)] blur-3xl" />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
};
