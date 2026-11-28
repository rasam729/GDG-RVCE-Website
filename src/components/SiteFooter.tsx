import { Link } from "@tanstack/react-router";
import { ArrowUp, ArrowUpRight, Instagram, Linkedin, Mail } from "lucide-react";
import { GdgLogo } from "./GdgLogo";
import { ConnectDino } from "./ConnectDino";
import { ColorCard } from "./ColorCard";
import { CHAPTER_URL, EMAIL, INSTAGRAM_URL, LINKEDIN_URL } from "@/lib/gdg-data";

const socials = [
  { label: "LinkedIn", handle: "Google Developer Groups RVCE", href: LINKEDIN_URL, Icon: Linkedin, tone: 0, ext: true },
  { label: "Instagram", handle: "@gdg_rvce", href: INSTAGRAM_URL, Icon: Instagram, tone: 1, ext: true },
  { label: "Email", handle: EMAIL, href: `mailto:${EMAIL}`, Icon: Mail, tone: 2, ext: false },
];

export function SiteFooter() {
  return (
    <footer className="relative mt-28 overflow-hidden border-t border-border">
      <div className="h-1.5 gdg-gradient-animated" />
      <div className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-g-blue/15 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-24 top-40 h-72 w-72 rounded-full bg-g-yellow/20 blur-3xl" aria-hidden="true" />
      <div className="bg-dots pointer-events-none absolute inset-x-0 top-0 h-[28rem]" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl px-5 pt-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-4 py-1.5 text-sm font-medium text-muted-foreground backdrop-blur">
            <span className="live-dot h-2 w-2 rounded-full bg-g-green" aria-hidden="true" />We'd love to hear from you
          </p>
          <h2 className="mt-5 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">Let's build something <span className="text-gradient-gdg">together</span></h2>
          <p className="mt-4 text-lg text-muted-foreground">Questions, ideas or want to collaborate? Reach out on any of these.</p>
        </div>

        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {socials.map(({ label, handle, href, Icon, tone, ext }) => (
            <li key={label}>
              <a href={href} {...(ext ? { target: "_blank", rel: "noreferrer" } : {})} aria-label={`${label}: ${handle}`} className="block h-full rounded-[1.75rem]">
                <ColorCard index={tone} className="flex items-center gap-4 p-6">
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white/25 shadow-inner backdrop-blur transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-lg font-bold">{label}</span>
                    <span className="block truncate text-sm font-medium opacity-95">{handle}</span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden="true" />
                </ColorCard>
              </a>
            </li>
          ))}
        </ul>

        <div className="flex justify-center pt-28"><ConnectDino /></div>

        <div className="mt-6 grid gap-8 border-t border-border py-10 sm:grid-cols-[1.4fr_1fr_1fr]">
          <div className="flex items-start gap-3">
            <GdgLogo className="h-8 w-16 shrink-0" />
            <div>
              <p className="font-display font-bold text-foreground">GDG on Campus RVCE</p>
              <p className="text-sm text-muted-foreground">RV College of Engineering, Bengaluru</p>
              <a href={CHAPTER_URL} target="_blank" rel="noreferrer" className="btn-pop mt-3 inline-flex items-center gap-1.5 rounded-full bg-g-blue px-4 py-2 text-sm font-semibold text-white">Join the chapter <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></a>
            </div>
          </div>
          <nav aria-label="Footer">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Explore</p>
            <ul className="mt-3 space-y-2 text-sm font-medium">
              <li><Link to="/" className="text-foreground hover:underline">Home</Link></li>
              <li><Link to="/events" className="text-foreground hover:underline">Events</Link></li>
              <li><Link to="/team" className="text-foreground hover:underline">Team</Link></li>
            </ul>
          </nav>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Contact</p>
            <ul className="mt-3 space-y-2 text-sm font-medium">
              <li><a href={`mailto:${EMAIL}`} className="text-foreground hover:underline">{EMAIL}</a></li>
              <li><a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="text-foreground hover:underline">Instagram</a></li>
              <li><a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className="text-foreground hover:underline">LinkedIn</a></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-border py-6 sm:flex-row">
          <p className="max-w-2xl text-center text-xs text-muted-foreground sm:text-left">© 2026 GDG RVCE · Built with curiosity. A community site, not an official Google product. Photos: pravatar.cc and picsum.photos (placeholders). Fonts: Poppins (Google Fonts). Icons: Lucide.</p>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="btn-pop inline-flex shrink-0 items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground">
            Back to top <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
