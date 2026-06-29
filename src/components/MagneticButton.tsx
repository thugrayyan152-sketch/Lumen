"use client";

import { useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

type Props = {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "ghost";
  className?: string;
  onClick?: () => void;
  "aria-label"?: string;
};

/**
 * Premium, clearly-visible magnetic button.
 * - Transform-only motion (translate/scale) → no layout thrash.
 * - Primary: bold lime fill + glow that intensifies on hover.
 * - Ghost: visible lime outline with a fill that wipes up on hover.
 * - Shine sweep on both. Magnetism off for reduced-motion / coarse pointers.
 */
export default function MagneticButton({
  children,
  href,
  variant = "primary",
  className = "",
  onClick,
  ...rest
}: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const reduce = useReducedMotion();

  const handleMove = (e: React.MouseEvent) => {
    if (reduce) return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * 0.22;
    const y = (e.clientY - (r.top + r.height / 2)) * 0.3;
    setPos({ x, y });
  };

  const reset = () => setPos({ x: 0, y: 0 });

  const isPrimary = variant === "primary";

  const base =
    "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-semibold tracking-tight select-none px-8 py-4 text-[0.98rem] focus-visible:outline-2 isolate";

  const styles = isPrimary
    ? "bg-accent text-ink-950 shadow-[0_8px_30px_-8px_rgba(198,242,78,0.55)] hover:shadow-[0_14px_44px_-6px_rgba(198,242,78,0.8)]"
    : "border-2 border-accent text-accent hover:text-ink-950";

  return (
    <motion.a
      ref={ref}
      href={href}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      data-cursor="hover"
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 180, damping: 15, mass: 0.22 }}
      className={`${base} ${styles} ${className}`}
      style={{ willChange: "transform" }}
      whileHover={reduce ? undefined : { scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      {...rest}
    >
      {/* Ghost fill wipe (lime fills up from bottom on hover) */}
      {!isPrimary && (
        <span
          aria-hidden
          className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-accent transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100"
        />
      )}

      <span className="relative z-10 inline-flex items-center gap-2 transition-transform duration-300 group-hover:gap-3">
        {children}
      </span>

      {/* Shine sweep */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10 overflow-hidden rounded-full"
      >
        <span className="absolute inset-y-0 left-0 w-1/3 -translate-x-[140%] -skew-x-12 bg-white/35 blur-md transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-[260%]" />
      </span>
    </motion.a>
  );
}
