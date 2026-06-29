const ITEMS = [
  "Brand Identity",
  "Product Design",
  "Web Engineering",
  "Design Systems",
  "Motion",
  "Strategy",
  "Art Direction",
];

export default function Marquee() {
  return (
    <section
      aria-label="Studio capabilities"
      className="border-y border-ink-800 bg-ink-900/40 py-6"
    >
      <div className="relative flex overflow-hidden">
        <div className="marquee-track">
          {[...ITEMS, ...ITEMS].map((item, i) => (
            <span
              key={i}
              // Second copy is purely visual filler for the loop.
              aria-hidden={i >= ITEMS.length}
              className="mx-8 inline-flex items-center gap-8 font-display text-xl font-medium text-mist-300"
            >
              {item}
              <span className="text-accent" aria-hidden>
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
