"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Word-by-word "rise" reveal for a heading. Splits text into words wrapped in
 * masked spans and animates translateY only (GPU). Rebuilds nothing on resize.
 * Falls back to plain visible text under reduced-motion.
 */
export function useSplitReveal<T extends HTMLElement>(start = "top 85%") {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const text = el.textContent ?? "";
    const words = text.split(/\s+/).filter(Boolean);
    el.textContent = "";
    el.setAttribute("aria-label", text);

    const spans: HTMLElement[] = [];
    words.forEach((word, i) => {
      const line = document.createElement("span");
      line.className = "split-line";
      line.setAttribute("aria-hidden", "true");
      const inner = document.createElement("span");
      inner.className = "split-word";
      inner.textContent = word + (i < words.length - 1 ? "\u00A0" : "");
      line.appendChild(inner);
      el.appendChild(line);
      spans.push(inner);
    });

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.to(spans, {
        yPercent: 0,
        duration: 0.9,
        ease: "power4.out",
        stagger: 0.05,
        force3D: true,
        scrollTrigger: { trigger: el, start, once: true },
        onComplete: () => gsap.set(spans, { clearProps: "willChange" }),
      });
    }, el);

    return () => {
      ctx.revert();
      el.textContent = text;
    };
  }, [start]);

  return ref;
}
