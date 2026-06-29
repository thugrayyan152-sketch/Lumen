"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Official Lenis <-> GSAP ScrollTrigger integration.
 * - One single rAF loop, driven by GSAP's ticker (no double loops -> no jank).
 * - Lenis scroll events update ScrollTrigger.
 * - Respects prefers-reduced-motion (falls back to native scroll).
 */
export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    gsap.registerPlugin(ScrollTrigger);

    if (prefersReduced) {
      // No smooth scroll, but still refresh triggers.
      ScrollTrigger.refresh();
      return;
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    // Sync Lenis scroll position to ScrollTrigger.
    lenis.on("scroll", ScrollTrigger.update);

    // Drive Lenis from GSAP's ticker — single source of truth.
    const raf = (time: number) => {
      lenis.raf(time * 1000); // gsap ticker time is in seconds
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // Expose for anchor links.
    (window as Window & { __lenis?: Lenis }).__lenis = lenis;

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      delete (window as Window & { __lenis?: Lenis }).__lenis;
    };
  }, []);

  return <>{children}</>;
}
