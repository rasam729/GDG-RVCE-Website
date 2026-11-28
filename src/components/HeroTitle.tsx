const word = (s: string, colors: string[], offset = 0) =>
  [...s].map((ch, i) => ({ ch, c: colors[i % colors.length]!, i: i + offset }));

const GDG = word("GDG", ["var(--g-blue)", "var(--g-red)", "var(--g-yellow)"]);
const RVCE = word("RVCE", ["var(--g-green)", "var(--g-blue)", "var(--g-red)", "var(--g-yellow)"], 3);

/** The main wordmark: each letter has its own Google colour, depth and a hover bounce. */
export function HeroTitle() {
  return (
    <h1 className="font-display text-[clamp(2.75rem,14vw,10.5rem)] font-black leading-[0.95] tracking-[-0.04em]">
      <span className="sr-only">GDG RVCE</span>
      <span aria-hidden="true" className="inline-flex flex-wrap items-baseline justify-center gap-x-[0.18em]">
        <span>{GDG.map((l) => <span key={l.i} className="hero-letter" style={{ ["--c" as string]: l.c, ["--i" as string]: l.i }}>{l.ch}</span>)}</span>
        <span>{RVCE.map((l) => <span key={l.i} className="hero-letter" style={{ ["--c" as string]: l.c, ["--i" as string]: l.i }}>{l.ch}</span>)}</span>
      </span>
    </h1>
  );
}
