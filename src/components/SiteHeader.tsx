import { Link } from "@tanstack/react-router";
import { GdgLogo } from "./GdgLogo";
import { ThemeToggle } from "./ThemeToggle";
import { CHAPTER_URL } from "@/lib/gdg-data";

const nav = [
  { to: "/", label: "Home" },
  { to: "/events", label: "Events" },
  { to: "/team", label: "Team" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/80 backdrop-blur-xl">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">Skip to content</a>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-5">
        <Link to="/" aria-label="GDG RVCE home" className="flex items-center gap-2.5 font-display font-bold tracking-tight text-foreground">
          <GdgLogo className="h-7 w-14" />
          <span className="text-base sm:text-lg">GDG <span className="font-semibold text-muted-foreground">RVCE</span></span>
        </Link>
        <nav aria-label="Main" className="flex items-center gap-1 sm:gap-1.5">
          <ul className="flex items-center gap-0.5 rounded-full border border-border bg-card/70 p-1">
            {nav.map((n) => (
              <li key={n.to}>
                <Link to={n.to} activeOptions={{ exact: true }}
                  className="block rounded-full px-2.5 py-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground sm:px-4 sm:py-1.5 sm:text-sm"
                  activeProps={{ className: "bg-primary text-primary-foreground hover:text-primary-foreground shadow-sm" }}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <ThemeToggle />
          <a href={CHAPTER_URL} target="_blank" rel="noreferrer" className="btn-pop ml-1 hidden rounded-full bg-g-blue px-5 py-2 text-sm font-semibold text-white shadow-sm sm:inline-block">Join us</a>
        </nav>
      </div>
    </header>
  );
}
