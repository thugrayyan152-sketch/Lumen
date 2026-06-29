"use client";

import { useEffect, useRef } from "react";

/**
 * Interactive flow-field — works with BOTH mouse and touch.
 * - Pointer Events cover mouse + finger; we also emit on scroll so the colour
 *   flow activates the moment a mobile user touches or scrolls the screen.
 * - Each particle keeps the pointer's velocity + a curl, so a circular gesture
 *   (mouse or finger) draws spiral trails; straight motion draws flowing lines.
 * - Pure 2D canvas, additive blending, capped particle count + DPR.
 * - Single rAF loop, no React state. Only disabled for reduced-motion.
 */
const COLORS = [
  [198, 242, 78], // lime
  [54, 200, 158], // teal-green
  [70, 150, 230], // ocean blue
];

type P = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
  size: number;
  c: number[];
};

export default function FlowField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const canvas = ref.current!;
    const ctx = canvas.getContext("2d", { alpha: true })!;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    let w = 0;
    let h = 0;
    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("orientationchange", resize, { passive: true });

    const particles: P[] = [];
    const MAX = 200; // hard cap → stays light on mobile
    let colorIdx = 0;

    let mx = w / 2;
    let my = h / 2;
    let px = mx;
    let py = my;
    let lastMx = mx;
    let lastMy = my;
    let active = false;
    let lastEmit = 0;

    // ---- Pointer (mouse + touch) ----
    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      active = true;
    };
    const onDown = (e: PointerEvent) => {
      // Jump to touch point on first contact so the burst appears under finger.
      mx = e.clientX;
      my = e.clientY;
      px = mx;
      py = my;
      lastMx = mx;
      lastMy = my;
      active = true;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });

    // ---- Scroll-driven emission (mobile-friendly) ----
    // When the page scrolls we nudge the emitter point and seed velocity so the
    // colour flow comes alive on scroll, even without a moving finger.
    let lastScroll = window.scrollY;
    const onScroll = () => {
      const dy = window.scrollY - lastScroll;
      lastScroll = window.scrollY;
      if (Math.abs(dy) < 1) return;
      active = true;
      // Anchor near the last touch x (or centre) and inject vertical velocity.
      const ix = mx || w / 2;
      const iy = Math.min(Math.max(my || h / 2, h * 0.15), h * 0.85);
      const v = Math.max(-26, Math.min(26, -dy * 0.6));
      for (let i = 0; i < 2; i++) {
        spawn(
          ix + (Math.random() - 0.5) * w * 0.5,
          iy + (Math.random() - 0.5) * 40,
          (Math.random() - 0.5) * 6,
          v
        );
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const spawn = (x: number, y: number, vx: number, vy: number) => {
      if (particles.length >= MAX) particles.shift();
      const speed = Math.hypot(vx, vy);
      // Curl: rotate velocity so circular gestures spiral.
      const ang = Math.atan2(vy, vx) + 0.6;
      const curl = Math.min(speed * 0.25, 3.2);
      particles.push({
        x,
        y,
        vx: vx * 0.35 + Math.cos(ang) * curl,
        vy: vy * 0.35 + Math.sin(ang) * curl,
        life: 0,
        max: 70 + Math.random() * 50,
        size: 14 + Math.random() * 26 + speed * 0.6,
        c: COLORS[colorIdx % COLORS.length],
      });
    };

    const loop = () => {
      px += (mx - px) * 0.35;
      py += (my - py) * 0.35;
      const vx = px - lastMx;
      const vy = py - lastMy;
      lastMx = px;
      lastMy = py;
      const moved = Math.hypot(vx, vy);

      const now = performance.now();
      if (active && moved > 0.4 && now - lastEmit > 12) {
        lastEmit = now;
        if (Math.random() < 0.06) colorIdx++;
        const n = Math.min(3, 1 + Math.floor(moved / 14));
        for (let i = 0; i < n; i++) {
          spawn(
            px + (Math.random() - 0.5) * 6,
            py + (Math.random() - 0.5) * 6,
            vx,
            vy
          );
        }
      }

      // Soft trail decay.
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0,0,0,0.06)";
      ctx.fillRect(0, 0, w, h);

      ctx.globalCompositeOperation = "lighter";
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life++;
        const a = Math.atan2(p.vy, p.vx) + 0.04; // gentle inward curl
        const sp = Math.hypot(p.vx, p.vy) * 0.96;
        p.vx = Math.cos(a) * sp;
        p.vy = Math.sin(a) * sp;
        p.x += p.vx;
        p.y += p.vy;

        const t = p.life / p.max;
        if (t >= 1) {
          particles.splice(i, 1);
          continue;
        }
        const alpha = Math.sin((1 - t) * Math.PI) * 0.5;
        const r = p.size * (0.6 + t * 0.9);
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
        const [cr, cg, cb] = p.c;
        g.addColorStop(0, `rgba(${cr},${cg},${cb},${alpha})`);
        g.addColorStop(1, `rgba(${cr},${cg},${cb},0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = requestAnimationFrame(loop);
    };

    let raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("orientationchange", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return <canvas ref={ref} className="flow-canvas" aria-hidden="true" />;
}
