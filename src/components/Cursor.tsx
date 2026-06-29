"use client";

import { useEffect, useRef } from "react";

/**
 * Custom cursor / touch indicator: a precise dot + a lagging ring (lerp).
 * - Desktop: follows the mouse.
 * - Mobile/touch: follows the finger while touching, fades out on release.
 * Pure transform updates in ONE rAF loop — no React re-renders, no layout.
 * Only disabled for reduced-motion.
 */
export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const dot = dotRef.current!;
    const ring = ringRef.current!;
    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let raf = 0;
    let visible = false;
    let fadeTimer: number | undefined;

    const show = () => {
      if (visible) return;
      visible = true;
      dot.style.opacity = "1";
      ring.style.opacity = "1";
    };
    const hide = () => {
      visible = false;
      dot.style.opacity = "0";
      ring.style.opacity = "0";
    };

    const setHover = (target: EventTarget | null) => {
      const t = target as HTMLElement | null;
      const interactive = t?.closest?.(
        "a, button, [data-cursor='hover'], input, textarea, [role='button']"
      );
      ring.classList.toggle("is-hover", !!interactive);
    };

    const onPointerMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      show();
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
      setHover(e.target);
      // On touch, fade shortly after the finger stops/leaves.
      if (e.pointerType === "touch") {
        window.clearTimeout(fadeTimer);
        fadeTimer = window.setTimeout(hide, 700);
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      rx = mx;
      ry = my;
      show();
      ring.classList.add("is-press");
      setHover(e.target);
    };
    const onPointerUp = (e: PointerEvent) => {
      ring.classList.remove("is-press");
      if (e.pointerType === "touch") {
        window.clearTimeout(fadeTimer);
        fadeTimer = window.setTimeout(hide, 500);
      }
    };

    const loop = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };

    const onWindowLeave = () => hide();

    dot.style.opacity = "0";
    ring.style.opacity = "0";
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("pointercancel", onPointerUp, { passive: true });
    document.addEventListener("mouseleave", onWindowLeave);
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(fadeTimer);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      document.removeEventListener("mouseleave", onWindowLeave);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden />
      <div ref={ringRef} className="cursor-ring" aria-hidden />
    </>
  );
}
