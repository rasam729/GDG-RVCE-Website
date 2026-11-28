export function SectionTitle({ eyebrow, title, blurb }: { eyebrow: string; title: string; blurb?: string }) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-g-blue dark:text-[oklch(0.78_0.13_259)]">
        <span className="h-px w-8 bg-current" />{eyebrow}
      </p>
      <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">{title}</h2>
      {blurb && <p className="mt-3 text-lg text-muted-foreground">{blurb}</p>}
      <div className="mt-5 flex h-1.5 w-24 gap-1 overflow-hidden rounded-full">
        <span className="flex-1 bg-g-blue" /><span className="flex-1 bg-g-red" /><span className="flex-1 bg-g-yellow" /><span className="flex-1 bg-g-green" />
      </div>
    </div>
  );
}
