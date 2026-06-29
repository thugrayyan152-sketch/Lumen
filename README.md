# Lumen — Premium Studio Single-Page Site

A high-end, **performance-first** single-page marketing site for a modern design/agency-style brand. Built to feel like a top Awwwards site while staying lightweight and buttery-smooth on mid-range hardware.

> Content is generic placeholder copy — swap in real text/images later.

## Stack (exactly as specced)

- **Next.js 16** + **TypeScript** + **Tailwind CSS 4** (`@theme` token system)
- **Three.js + React Three Fiber + Drei** — ONE lightweight 3D hero accent (distorted low-poly icosahedron, `detail=2`, capped DPR 1.5), lazy-loaded via `React.lazy` + Suspense, **only mounted on desktop + motion-allowed**, CSS glow fallback otherwise
- **GSAP + ScrollTrigger** — scroll-reveal (transform + opacity only)
- **Lenis** — smooth scroll, synced to ScrollTrigger via GSAP's single rAF ticker (official pattern, no double loop)
- **Framer Motion** — micro-interactions (magnetic buttons, nav show/hide, scroll progress)

## Run it

```bash
cd site
npm install      # already done in this workspace
npm run dev      # http://localhost:3000
# or
npm run build && npm run start
```

> The in-app file preview can't run a Node server, so open it locally to see motion/3D. Production build is verified passing.

## Interactive background & buttons

- **Side-to-side flowing gradient** — a dark, clear 3-color (teal-green → olive-lime → ocean) linear gradient whose stops physically travel left↔right (the left color reaches the right edge and back), plus a slower reversed screen layer for depth. `background-position` only → GPU-cheap.
- **Flow-field — mouse AND touch** (`FlowField.tsx`) — a fixed 2D canvas that emits soft colored ink particles along the pointer. Velocity inherits direction + a curl, so **circular gestures draw spirals** and straight motion draws lines. On mobile it fires on **touch + scroll** (scrolling the page seeds vertical colour flow). Capped at 200 particles, DPR ≤ 1.5, one rAF loop, additive blending. Only off for reduced-motion.
- **Cursor / touch indicator** — follows the mouse on desktop; on mobile it follows the finger and fades after release. Pointer-events disabled so it never blocks taps.
- **Buttons** — bold and clearly visible. Primary = solid lime with a glow that intensifies + lifts on hover; Ghost = visible 2px lime outline that fills up on hover (text flips to ink). Both have a shine sweep, magnetic pull, and content nudge.

## Design system (brandkit / ckm-design-system)

- **Theme:** dark, near-black canvas (`#08090b`) — premium, focused
- **Accent:** one confident electric-lime (`#c6f24e`)
- **Type:** Space Grotesk (display) + Inter (body), self-hosted via `next/font` (no external request)
- **Scale:** fluid `clamp()` minor-third type scale; 4pt-based spacing; consistent radii & easings as CSS tokens

## Performance decisions (non-negotiables met)

1. **No heavy 3D** — single decorative mesh, ~320 tris, no shadows/post-processing, `dpr={[1,1.5]}`.
2. **Lazy 3D** — code-split into its own chunk (Three.js ~820KB **excluded** from initial page payload), mounted on `requestIdleCallback`.
3. **Transform/opacity-only animations** — no animating layout props (top/left/width); `will-change` set during tweens and **cleared on complete** to free compositor layers.
4. **Single rAF loop** — Lenis driven by GSAP ticker, no competing loops → no scroll jank.
5. **Next/Image** — AVIF/WebP, responsive `sizes`, lazy by default.
6. **Lean bundle** — only the listed libraries; `optimizePackageImports` on framer-motion & drei.

## Accessibility (fixing-accessibility)

- All text/UI contrast verified **≥ AA** (body text 6.2–17.6:1; accent 15.4:1).
- Visible `:focus-visible` rings, skip-to-content link, ARIA labels on nav/menu/buttons, semantic landmarks.
- Full `prefers-reduced-motion` support: smooth scroll, reveals, marquee and magnetism all disabled; content shown immediately.

## SEO / metadata (fixing-metadata)

- Full `metadata` + `viewport` exports, Open Graph + Twitter cards, canonical, robots, `theme-color`, SVG favicon, custom OG image, and Organization JSON-LD.

## Structure

```
src/
  app/        layout (fonts/meta/JSON-LD), globals.css (design system), page.tsx
  lib/        SmoothScroll (Lenis↔GSAP), useReveal (scroll reveal hook)
  components/ Navbar, Hero, HeroCanvas (3D), Marquee, About, Services,
              Work, Testimonials, Contact, MagneticButton, ScrollProgress, Section
public/       generated project covers, og.svg, favicon.svg
```
