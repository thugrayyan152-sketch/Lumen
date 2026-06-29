"use client";

import { useRef, type ReactNode } from "react";

/**
 * 3D tilt + glare driven by pointer position (mouse OR touch). Writes a CSS
 * transform (rotateX/Y) directly — no state, no React re-render. Angles are
 * capped small so it stays subtle. On touch it reacts to the finger and resets
 * when the touch ends.
 */
export default function TiltCard({
  children,
  className = "",
  max = 6,
  href,
  "aria-label": ariaLabel,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
  href?: string;
  "aria-label"?: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null);

  const apply = (clientX: number, clientY: number) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (clientX - r.left) / r.width;
    const py = (clientY - r.top) / r.height;
    const rotY = (px - 0.5) * max * 2;
    const rotX = (0.5 - py) * max * 2;
    el.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
    el.style.setProperty("--mx", `${px * 100}%`);
    el.style.setProperty("--my", `${py * 100}%`);
    const glare = el.querySelector<HTMLElement>(".tilt-glare");
    if (glare) glare.style.opacity = "1";
  };

  const onMove = (e: React.PointerEvent) => apply(e.clientX, e.clientY);

  const reset = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
    const glare = el.querySelector<HTMLElement>(".tilt-glare");
    if (glare) glare.style.opacity = "0";
  };

  return (
    <a
      ref={ref}
      href={href}
      aria-label={ariaLabel}
      onPointerMove={onMove}
      onPointerLeave={reset}
      onPointerCancel={reset}
      onPointerUp={reset}
      className={`tilt ${className}`}
    >
      {children}
      <span className="tilt-glare" aria-hidden />
    </a>
  );
}
