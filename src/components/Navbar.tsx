"use client";

import { useEffect, useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";
import Lenis from "lenis";

const LINKS = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Studio", href: "#about" },
  { label: "Voices", href: "#testimonials" },
];

export default function Navbar() {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 24);
        // Show at top / when scrolling up; hide when scrolling down past nav.
        if (y > 140 && y > last) setHidden(true);
        else setHidden(false);
        last = y;
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    const lenis = (window as Window & { __lenis?: Lenis }).__lenis;
    const target = document.querySelector(href) as HTMLElement | null;
    if (lenis && target) lenis.scrollTo(target, { offset: -80 });
    else target?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <motion.header
      initial={false}
      animate={{ y: hidden && !open ? "-120%" : "0%" }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-100 flex justify-center pt-3 sm:pt-4"
      style={{ willChange: "transform" }}
    >
      <nav
        aria-label="Primary"
        className={`container-px flex w-full max-w-7xl items-center justify-between rounded-full border py-2.5 transition-colors duration-500 ${
          scrolled || open
            ? "border-ink-700 bg-ink-900/80 backdrop-blur-xl"
            : "border-transparent bg-transparent"
        }`}
        style={{ paddingInline: "clamp(1rem, 3vw, 1.75rem)" }}
      >
        <a
          href="#hero"
          onClick={go("#hero")}
          className="flex items-center gap-2.5 text-mist-100"
          aria-label="Lumen, back to top"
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
          <span className="font-display text-lg font-semibold tracking-tight">
            Lumen
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={go(l.href)}
                className="relative rounded-full px-4 py-2 text-sm text-mist-300 transition-colors hover:text-mist-100"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            onClick={go("#contact")}
            data-cursor="hover"
            className="hidden rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-ink-950 shadow-[0_6px_22px_-8px_rgba(198,242,78,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-soft hover:shadow-[0_12px_30px_-6px_rgba(198,242,78,0.9)] sm:inline-flex"
          >
            Start a project
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-10 w-10 place-items-center rounded-full border border-ink-600 text-mist-100 md:hidden"
          >
            <span className="relative block h-3 w-4">
              <span
                className={`absolute left-0 block h-0.5 w-4 bg-current transition-transform duration-300 ${
                  open ? "top-1.5 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 top-2.5 block h-0.5 w-4 bg-current transition-transform duration-300 ${
                  open ? "-translate-y-1 -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="container-px absolute top-[4.5rem] w-full max-w-7xl md:hidden"
            style={{ willChange: "transform, opacity" }}
          >
            <ul className="flex flex-col gap-1 rounded-2xl border border-ink-700 bg-ink-900/95 p-3 backdrop-blur-xl">
              {[...LINKS, { label: "Start a project", href: "#contact" }].map(
                (l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      onClick={go(l.href)}
                      className="block rounded-xl px-4 py-3 text-base text-mist-100 transition-colors hover:bg-ink-800"
                    >
                      {l.label}
                    </a>
                  </li>
                )
              )}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
