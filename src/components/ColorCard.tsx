import type { ReactNode } from "react";

const tones = [
  { bg: "var(--g-blue)", fg: "text-primary-foreground" },
  { bg: "var(--g-red)", fg: "text-primary-foreground" },
  { bg: "var(--g-yellow)", fg: "text-neutral-900" },
  { bg: "var(--g-green)", fg: "text-primary-foreground" },
];
export const toneAt = (i: number) => tones[i % 4] ?? tones[0]!;

/** Colour-filled card with a soft highlight, hairline inner border and layered depth. */
export function ColorCard({ index, children, className = "" }: { index: number; children: ReactNode; className?: string }) {
  const t = toneAt(index);
  const dark = t.fg.includes("neutral");
  return (
    <div
      className={`card-rise group relative h-full overflow-hidden rounded-[1.75rem] ${t.fg} ${className}`}
      style={{
        background: `linear-gradient(150deg, color-mix(in oklab, ${t.bg} 86%, white) 0%, ${t.bg} 48%, color-mix(in oklab, ${t.bg} 80%, black) 100%)`,
        boxShadow: `inset 0 1px 0 0 rgb(255 255 255 / .38), inset 0 0 0 1px rgb(255 255 255 / .12), 0 14px 30px -20px color-mix(in oklab, ${t.bg} 80%, black)`,
        ["--accent-c" as string]: t.bg,
      }}
    >
      {/* soft light from the top-left + subtle dot texture */}
      <div className="pointer-events-none absolute -left-16 -top-20 h-56 w-56 rounded-full bg-white/25 blur-3xl transition-transform duration-700 group-hover:translate-x-6 group-hover:translate-y-4" />
      <div className="pointer-events-none absolute inset-0 opacity-[.18]" style={{ backgroundImage: `radial-gradient(${dark ? "#000" : "#fff"} 1px, transparent 1px)`, backgroundSize: "16px 16px", maskImage: "linear-gradient(135deg, transparent 35%, black)" }} />
      <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-25 transition-transform duration-700 group-hover:scale-110" viewBox="0 0 300 300" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 230 C 80 180, 160 280, 300 200 L300 300 L0 300Z" fill="white" opacity=".3" />
        <circle cx="275" cy="262" r="64" fill="white" opacity=".14" />
      </svg>
      <div className="relative h-full">{children}</div>
    </div>
  );
}
