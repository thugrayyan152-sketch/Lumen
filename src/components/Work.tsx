"use client";

import Image from "next/image";
import { useReveal } from "@/lib/useReveal";
import { SectionHeading } from "./Section";
import TiltCard from "./TiltCard";

const PROJECTS = [
  {
    title: "Aperture",
    category: "Brand · Web",
    year: "2026",
    img: "/work-1.jpg",
    span: "lg:col-span-7",
  },
  {
    title: "Northwind",
    category: "Product Design",
    year: "2025",
    img: "/work-2.jpg",
    span: "lg:col-span-5",
  },
  {
    title: "Solace Health",
    category: "Design System",
    year: "2025",
    img: "/work-3.jpg",
    span: "lg:col-span-5",
  },
  {
    title: "Cadence",
    category: "Brand · Motion",
    year: "2024",
    img: "/work-4.jpg",
    span: "lg:col-span-7",
  },
];

export default function Work() {
  const ref = useReveal<HTMLElement>({ stagger: 0.12, y: 36 });

  return (
    <section
      ref={ref}
      id="work"
      className="container-px mx-auto max-w-7xl scroll-mt-24 py-28 sm:py-36"
    >
      <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
        <div>
          <SectionHeading index="03" eyebrow="Selected Work" />
          <h2
            data-reveal
            className="font-display text-3xl font-semibold leading-tight tracking-tight text-mist-100"
          >
            Recent projects.
          </h2>
        </div>
        <a
          data-reveal
          href="#contact"
          className="group inline-flex items-center gap-2 text-sm text-mist-300 transition-colors hover:text-accent"
        >
          See full archive
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </a>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {PROJECTS.map((p) => (
          <div key={p.title} data-reveal className={p.span}>
          <TiltCard
            href="#contact"
            className={`group relative block overflow-hidden rounded-2xl border border-ink-800 bg-ink-900`}
            aria-label={`${p.title} — ${p.category}`}
          >
            <div className="relative aspect-[16/11] overflow-hidden">
              <Image
                src={p.img}
                alt={`${p.title} project cover`}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-ink-950/10 to-transparent"
              />
              {/* Hover reveal chip */}
              <span className="absolute right-4 top-4 translate-y-[-8px] rounded-full bg-accent px-3 py-1.5 text-xs font-medium text-ink-950 opacity-0 transition-all duration-400 ease-out group-hover:translate-y-0 group-hover:opacity-100">
                View case →
              </span>
            </div>

            <div className="flex items-end justify-between gap-4 p-6">
              <div>
                <h3 className="font-display text-xl font-semibold text-mist-100">
                  {p.title}
                </h3>
                <p className="mt-1 text-sm text-mist-400">{p.category}</p>
              </div>
              <span className="font-display text-sm text-mist-400">
                {p.year}
              </span>
            </div>
          </TiltCard>
          </div>
        ))}
      </div>
    </section>
  );
}
