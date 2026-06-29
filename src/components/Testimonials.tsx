"use client";

import { useReveal } from "@/lib/useReveal";
import { SectionHeading } from "./Section";

const QUOTES = [
  {
    quote:
      "Lumen didn't just redesign our product — they reframed how we think about it. Sign-ups jumped 41% in the first quarter.",
    name: "Maya Chen",
    role: "CEO, Northwind",
    featured: true,
  },
  {
    quote:
      "The most senior, lowest-ego team we've worked with. Everything shipped on time and looked better than the comps.",
    name: "David Osei",
    role: "VP Product, Solace",
  },
  {
    quote:
      "Our brand finally feels like us. Investors noticed within a week.",
    name: "Priya Nair",
    role: "Founder, Cadence",
  },
  {
    quote:
      "Pixel-perfect, blazing fast, and accessible out of the box. Rare to get all three.",
    name: "Tom Reyes",
    role: "Eng Lead, Aperture",
  },
];

export default function Testimonials() {
  const ref = useReveal<HTMLElement>({ stagger: 0.1, y: 30 });

  return (
    <section
      ref={ref}
      id="testimonials"
      className="border-t border-ink-800 bg-ink-900/30 scroll-mt-24"
    >
      <div className="container-px mx-auto max-w-7xl py-28 sm:py-36">
        <SectionHeading index="04" eyebrow="Voices" />
        <h2
          data-reveal
          className="mb-14 max-w-2xl font-display text-3xl font-semibold leading-tight tracking-tight text-balance text-mist-100"
        >
          Teams keep coming back. Here&apos;s why.
        </h2>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {QUOTES.map((q) => (
            <figure
              key={q.name}
              data-reveal
              className={`flex flex-col justify-between rounded-2xl border border-ink-800 p-7 transition-colors duration-300 hover:border-ink-600 ${
                q.featured
                  ? "bg-accent text-ink-950 lg:row-span-2"
                  : "bg-ink-950"
              }`}
            >
              <blockquote
                className={`font-display leading-snug ${
                  q.featured ? "text-2xl font-medium" : "text-lg text-mist-100"
                }`}
              >
                <span aria-hidden className="opacity-40">
                  “
                </span>
                {q.quote}
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-3">
                <span
                  aria-hidden
                  className={`grid h-10 w-10 place-items-center rounded-full font-display text-sm font-semibold ${
                    q.featured
                      ? "bg-ink-950/15 text-ink-950"
                      : "bg-ink-800 text-accent"
                  }`}
                >
                  {q.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </span>
                <div>
                  <div
                    className={`text-sm font-medium ${
                      q.featured ? "text-ink-950" : "text-mist-100"
                    }`}
                  >
                    {q.name}
                  </div>
                  <div
                    className={`text-xs ${
                      q.featured ? "text-ink-950/70" : "text-mist-400"
                    }`}
                  >
                    {q.role}
                  </div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
