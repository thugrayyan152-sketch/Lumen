"use client";

import { useReveal } from "@/lib/useReveal";
import { SectionHeading } from "./Section";

export default function About() {
  const ref = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      id="about"
      className="container-px mx-auto max-w-7xl scroll-mt-24 py-28 sm:py-36"
    >
      <SectionHeading index="01" eyebrow="The Studio" />

      <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
        <h2
          data-reveal
          className="font-display text-3xl font-semibold leading-tight tracking-tight text-balance text-mist-100"
        >
          We&apos;re a small, senior team obsessed with the details most
          studios skip — the ones your customers feel but can&apos;t name.
        </h2>

        <div className="space-y-6 self-end text-mist-300">
          <p data-reveal className="leading-relaxed text-pretty">
            Founded on the belief that craft is a competitive advantage, Lumen
            partners with founders and product teams from first principles to
            final pixel.
          </p>
          <p data-reveal className="leading-relaxed text-pretty">
            No bloated retainers, no hand-offs to junior teams. Just focused
            work, shipped with intention.
          </p>
        </div>
      </div>

      <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-ink-800 bg-ink-800 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ["Strategy-led", "Every pixel ladders up to a business outcome."],
          ["Senior-only", "The people you meet are the people who build."],
          ["Engineering DNA", "Designs that survive contact with production."],
          ["Long-term", "We measure success in quarters, not sprints."],
        ].map(([title, body]) => (
          <div
            key={title}
            data-reveal
            className="bg-ink-900 p-7 transition-colors duration-300 hover:bg-ink-800"
          >
            <h3 className="font-display text-lg font-medium text-mist-100">
              {title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-mist-400">{body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
