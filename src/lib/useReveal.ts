"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type RevealOptions = {
  /** Selector for child elements to stagger in. Defaults to [data-reveal]. */
  selector?: string;
  y?: number;
  stagger?: number;
  duration?: number;
  start?: string;
  once?: boolean;
};

/**
 * Lightweight scroll-reveal. Animates ONLY transform + opacity (GPU-composited).
 * Clears will-change after the tween to free the compositor layer.
 */
export function useReveal<T extends HTMLElement>(options: RevealOptions = {}) {
  const ref = useRef<T>(null);
  const {
    selector = "[data-reveal]",
    y = 28,
    stagger = 0.09,
    duration = 0.85,
    start = "top 82%",
    once = true,
  } = options;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const targets = el.querySelectorAll<HTMLElement>(selector);
    if (!targets.length) return;

    if (prefersReduced) {
      gsap.set(targets, { opacity: 1, y: 0, clearProps: "all" });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.set(targets, { opacity: 0, y, force3D: true });
      gsap.to(targets, {
        opacity: 1,
        y: 0,
        duration,
        stagger,
        ease: "power3.out",
        force3D: true,
        scrollTrigger: {
          trigger: el,
          start,
          once,
        },
        onComplete: () => gsap.set(targets, { clearProps: "willChange" }),
      });
    }, el);

    return () => ctx.revert();
  }, [selector, y, stagger, duration, start, once]);

  return ref;
}
