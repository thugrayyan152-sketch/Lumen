type Props = {
  eyebrow: string;
  index: string;
};

export function SectionHeading({ eyebrow, index }: Props) {
  return (
    <div className="mb-3 flex items-center gap-3 text-sm" data-reveal>
      <span className="font-display font-medium text-accent">{index}</span>
      <span className="h-px w-8 bg-ink-600" aria-hidden />
      <span className="uppercase tracking-[0.18em] text-mist-400">
        {eyebrow}
      </span>
    </div>
  );
}
