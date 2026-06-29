"use client";

import { useReveal } from "@/lib/useReveal";
import { useSplitReveal } from "@/lib/useSplitReveal";
import { SectionHeading } from "./Section";

const SERVICES = [
  {
    n: "S1",
    title: "Brand Identity",
    body: "Naming, visual systems, voice and guidelines that scale from a business card to a billboard.",
    tags: ["Logo & Marks", "Type & Color", "Guidelines"],
  },
  {
    n: "S2",
    title: "Product Design",
    body: "End-to-end UX and UI for web and mobile — research-backed, prototype-tested, ready to build.",
    tags: ["UX Research", "UI Systems", "Prototyping"],
  },
  {
    n: "S3",
    title: "Web Engineering",
    body: "Performant, accessible front-ends built with modern stacks. Fast by default, beautiful on every device.",
    tags: ["Next.js", "Motion", "CMS"],
  },
  {
    n: "S4",
    title: "Design Systems",
    body: "Component libraries and tokens that keep teams shipping consistent work at speed.",
    tags: ["Tokens", "Components", "Docs"],
  },
];

export default function Services() {
  const ref = useReveal<HTMLElement>({ stagger: 0.1 });
  const headingRef = useSplitReveal<HTMLHeadingElement>();

  return (
    <section
      ref={ref}
      id="services"
      className="border-y border-ink-800 bg-ink-900/30 scroll-mt-24"
    >
      <div className="container-px mx-auto max-w-7xl py-28 sm:py-36">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionHeading index="02" eyebrow="Capabilities" />
            <h2
              ref={headingRef}
              className="max-w-2xl font-display text-3xl font-semibold leading-tight tracking-tight text-balance text-mist-100"
            >
              Everything you need to launch and grow — under one roof.
            </h2>
          </div>
        </div>

        <div className="grid gap-px overflow-hidden rounded-2xl border border-ink-800 bg-ink-800 md:grid-cols-2">
          {SERVICES.map((s) => (
            <article
              key={s.title}
              data-reveal
              className="group relative bg-ink-950 p-8 transition-colors duration-300 hover:bg-ink-900 sm:p-10"
            >
              <div className="flex items-start justify-between">
                <span className="font-display text-sm font-medium text-mist-400">
                  {s.n}
                </span>
                <span
                  aria-hidden
                  className="text-mist-400 transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent"
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M7 17 17 7M9 7h8v8"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </div>

              <h3 className="mt-8 font-display text-2xl font-semibold text-mist-100">
                {s.title}
              </h3>
              <p className="mt-3 max-w-md leading-relaxed text-mist-300">
                {s.body}
              </p>

              <ul className="mt-6 flex flex-wrap gap-2">
                {s.tags.map((t) => (
                  <li
                    key={t}
                    className="rounded-full border border-ink-700 px-3 py-1 text-xs text-mist-400"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
