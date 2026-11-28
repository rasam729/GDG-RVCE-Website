export function GdgLogo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 60" className={className} aria-hidden="true">
      <g strokeLinecap="round" strokeWidth="16" fill="none">
        <line x1="44" y1="12" x2="14" y2="30" stroke="var(--g-red)" />
        <line x1="14" y1="30" x2="44" y2="48" stroke="var(--g-blue)" />
        <line x1="76" y1="12" x2="106" y2="30" stroke="var(--g-green)" />
        <line x1="106" y1="30" x2="76" y2="48" stroke="var(--g-yellow)" />
      </g>
    </svg>
  );
}
