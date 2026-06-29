"use client";

import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MagneticButton from "./MagneticButton";

const HeroCanvas = lazy(() => import("./HeroCanvas"));

function CanvasFallback() {
  // Pure-CSS glow orb — used on mobile / reduced-motion / before 3D loads.
  return (
    <div className="relative h-full w-full" aria-hidden>
      <div className="absolute left-1/2 top-1/2 h-[58%] w-[58%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/30 blur-3xl" />
      <div className="absolute left-1/2 top-1/2 h-[34%] w-[34%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-soft/60 blur-2xl" />
    </div>
  );
}

export default function Hero() {
  const [show3D, setShow3D] = useState(false);
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    // Only mount the 3D scene on capable, larger viewports + motion allowed.
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wide = window.matchMedia("(min-width: 768px)").matches;
    if (!reduce && wide) {
      // Defer to idle so it never blocks first paint.
      const id = (window.requestIdleCallback || window.setTimeout)(
        () => setShow3D(true),
        { timeout: 1200 } as IdleRequestOptions
      );
      return () => {
        if (window.cancelIdleCallback) window.cancelIdleCallback(id as number);
        else clearTimeout(id as number);
      };
    }
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !root.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const lines = gsap.utils.toArray<HTMLElement>("[data-hero-line] > span");
      gsap.set(lines, { yPercent: 110 });
      const tl = gsap.timeline({ delay: 0.15 });
      tl.to(lines, {
        yPercent: 0,
        duration: 1.05,
        ease: "power4.out",
        stagger: 0.08,
        force3D: true,
        onComplete: () => gsap.set(lines, { clearProps: "willChange" }),
      }).from(
        "[data-hero-fade]",
        {
          opacity: 0,
          y: 18,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
        },
        "-=0.6"
      );

      // Count-up stats (animate a proxy, write to textContent — no layout churn).
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const end = Number(el.dataset.count);
        const suffix = el.dataset.suffix ?? "";
        const obj = { v: 0 };
        gsap.to(obj, {
          v: end,
          duration: 1.6,
          ease: "power2.out",
          delay: 0.6,
          onUpdate: () => {
            el.textContent = Math.round(obj.v) + suffix;
          },
        });
      });

      // Subtle scroll parallax on the visual accent + headline (transform only).
      gsap.to("[data-hero-visual]", {
        yPercent: 18,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        },
      });
      gsap.to("[data-hero-copy]", {
        yPercent: -8,
        opacity: 0.5,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      id="hero"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-16"
    >
      {/* Ambient background */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
        style={{
          background:
            "radial-gradient(60% 50% at 78% 28%, rgba(198,242,78,0.10), transparent 70%), radial-gradient(50% 60% at 12% 90%, rgba(155,197,47,0.07), transparent 70%)",
        }}
      />

      {/* Animated aurora blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <span
          className="aurora"
          style={{
            top: "8%",
            right: "6%",
            width: "30rem",
            height: "30rem",
            background:
              "radial-gradient(circle, rgba(198,242,78,0.22), transparent 65%)",
          }}
        />
        <span
          className="aurora"
          style={{
            bottom: "0%",
            left: "-6%",
            width: "26rem",
            height: "26rem",
            animationDelay: "-7s",
            background:
              "radial-gradient(circle, rgba(155,197,47,0.16), transparent 65%)",
          }}
        />
      </div>

      <div className="container-px relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div data-hero-copy>
          <div
            data-hero-fade
            className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-ink-700 bg-ink-900/60 py-1.5 pl-2 pr-4 text-sm text-mist-300 backdrop-blur"
          >
            <span className="grid h-5 w-5 place-items-center rounded-full bg-accent/15">
              <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
            </span>
            Available for new projects — Q3 2026
          </div>

          <h1 className="font-display text-4xl font-semibold leading-[0.95] tracking-tight text-balance text-mist-100">
            <span className="reveal-clip" data-hero-line>
              <span>Design that</span>
            </span>{" "}
            <span className="reveal-clip" data-hero-line>
              <span>moves brands</span>
            </span>{" "}
            <span className="reveal-clip" data-hero-line>
              <span className="text-accent">forward.</span>
            </span>
          </h1>

          <p
            data-hero-fade
            className="mt-7 max-w-xl text-lg leading-relaxed text-mist-300 text-pretty"
          >
            Lumen is an independent studio uniting strategy, design and
            engineering to build identities and products that feel inevitable —
            and perform.
          </p>

          <div data-hero-fade className="mt-9 flex flex-wrap items-center gap-4">
            <MagneticButton href="#contact" aria-label="Start a project">
              Start a project
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path
                  d="M5 12h14m-6-6 6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </MagneticButton>
            <MagneticButton href="#work" variant="ghost">
              View our work
            </MagneticButton>
          </div>

          <dl
            data-hero-fade
            className="mt-14 flex flex-wrap gap-x-12 gap-y-6 border-t border-ink-800 pt-8"
          >
            {[
              { n: 12, suffix: "+", l: "Years crafting" },
              { n: 140, suffix: "", l: "Projects shipped" },
              { n: 28, suffix: "", l: "Awards & honors" },
            ].map((s) => (
              <div key={s.l}>
                <dt
                  className="font-display text-2xl font-semibold text-mist-100 tabular-nums"
                  data-count={s.n}
                  data-suffix={s.suffix}
                >
                  0{s.suffix}
                </dt>
                <dd className="text-sm text-mist-400">{s.l}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Visual accent */}
        <div
          data-hero-visual
          className="relative mx-auto aspect-square w-full max-w-md lg:max-w-none"
        >
          {/* Spinning conic glow ring */}
          <div
            aria-hidden
            className="spin-ring pointer-events-none absolute inset-[8%] rounded-full opacity-40"
            style={{
              background:
                "conic-gradient(from 0deg, transparent 0deg, rgba(198,242,78,0.35) 90deg, transparent 200deg, rgba(155,197,47,0.25) 320deg, transparent 360deg)",
              mask: "radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 1px))",
              WebkitMask:
                "radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 1px))",
            }}
          />
          <Suspense fallback={<CanvasFallback />}>
            {show3D ? <HeroCanvas /> : <CanvasFallback />}
          </Suspense>
        </div>
      </div>

      {/* Scroll cue */}
      <div
        data-hero-fade
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs uppercase tracking-[0.2em] text-mist-400 md:flex"
      >
        Scroll
        <span className="block h-9 w-px bg-gradient-to-b from-mist-400 to-transparent" />
      </div>
    </section>
  );
}
