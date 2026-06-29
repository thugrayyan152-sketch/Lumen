"use client";

import { useReveal } from "@/lib/useReveal";
import MagneticButton from "./MagneticButton";

export default function Contact() {
  const ref = useReveal<HTMLElement>({ y: 30 });
  const year = new Date().getFullYear();

  return (
    <footer
      ref={ref}
      id="contact"
      className="relative overflow-hidden scroll-mt-24"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(50% 60% at 50% 0%, rgba(198,242,78,0.10), transparent 70%)",
        }}
      />
      <div className="container-px relative z-10 mx-auto max-w-7xl pt-28 pb-12 sm:pt-36">
        <div className="text-center">
          <p
            data-reveal
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-ink-700 bg-ink-900/60 px-4 py-1.5 text-sm text-mist-300 backdrop-blur"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
            Taking on 2 new projects this quarter
          </p>
          <h2
            data-reveal
            className="mx-auto max-w-4xl font-display text-4xl font-semibold leading-[0.98] tracking-tight text-balance text-mist-100"
          >
            Let&apos;s build something
            <br className="hidden sm:block" /> worth remembering.
          </h2>
          <p
            data-reveal
            className="mx-auto mt-6 max-w-xl text-lg text-mist-300 text-pretty"
          >
            Tell us what you&apos;re working on. We reply to every serious
            inquiry within two business days.
          </p>
          <div
            data-reveal
            className="mt-9 flex flex-wrap items-center justify-center gap-4"
          >
            <MagneticButton
              href="mailto:hello@lumen.studio"
              aria-label="Email hello at lumen dot studio"
            >
              hello@lumen.studio
            </MagneticButton>
            <MagneticButton href="#work" variant="ghost">
              Book a call
            </MagneticButton>
          </div>
        </div>

        <div className="mt-24 grid gap-10 border-t border-ink-800 pt-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <a
              href="#hero"
              className="flex items-center gap-2.5 text-mist-100"
              aria-label="Lumen home"
            >
              <span className="grid h-7 w-7 place-items-center rounded-full bg-accent text-ink-950">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path
                    d="M12 2v20M2 12h20"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <span className="font-display text-lg font-semibold">Lumen</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-mist-400">
              Independent design &amp; engineering studio. Working worldwide,
              based in the cloud.
            </p>
          </div>

          <nav aria-label="Footer">
            <h3 className="text-xs uppercase tracking-[0.18em] text-mist-400">
              Studio
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {["Work", "Services", "Studio", "Voices"].map((l) => (
                <li key={l}>
                  <a
                    href={`#${l === "Studio" ? "about" : l === "Voices" ? "testimonials" : l.toLowerCase()}`}
                    className="fx-link text-mist-300 transition-colors hover:text-accent"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Social">
            <h3 className="text-xs uppercase tracking-[0.18em] text-mist-400">
              Connect
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {["Twitter", "LinkedIn", "Instagram", "Dribbble"].map((l) => (
                <li key={l}>
                  <a
                    href="#contact"
                    className="fx-link text-mist-300 transition-colors hover:text-accent"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-ink-800 pt-6 text-xs text-mist-400 sm:flex-row">
          <p>© {year} Lumen Studio. All rights reserved.</p>
          <p className="flex items-center gap-4">
            <a href="#contact" className="transition-colors hover:text-mist-100">
              Privacy
            </a>
            <a href="#contact" className="transition-colors hover:text-mist-100">
              Terms
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
