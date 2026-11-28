import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { CalendarDays, MapPin, Search, SearchX } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionTitle } from "@/components/SectionTitle";
import { ColorCard } from "@/components/ColorCard";
import { Countdown } from "@/components/Countdown";
import { EventDialog } from "@/components/EventDialog";
import { eventPhoto, events, type GdgEvent } from "@/lib/gdg-data";

export const Route = createFileRoute("/events")({
  head: () => ({
    meta: [
      { title: "Events — GDG RVCE" },
      { name: "description", content: "Workshops, talks and hackathons organized by GDG on Campus RVCE." },
      { property: "og:title", content: "Events — GDG RVCE" },
      { property: "og:description", content: "Workshops, talks and hackathons organized by GDG on Campus RVCE." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EventsPage,
});

const tags = ["All", ...Array.from(new Set(events.map((e) => e.tag)))];
const statuses = ["All", "Upcoming", "Past"] as const;

function EventsPage() {
  const [q, setQ] = useState("");
  const [tag, setTag] = useState("All");
  const [status, setStatus] = useState<(typeof statuses)[number]>("All");
  const [open, setOpen] = useState<GdgEvent | null>(null);

  const filtered = useMemo(() => events.filter((e) =>
    (tag === "All" || e.tag === tag) &&
    (status === "All" || (status === "Upcoming") === !!e.upcoming) &&
    `${e.title} ${e.tag} ${e.summary}`.toLowerCase().includes(q.trim().toLowerCase())), [q, tag, status]);
  const upcoming = filtered.filter((e) => e.upcoming);
  const past = filtered.filter((e) => !e.upcoming);

  const chip = (active: boolean) =>
    `rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${active ? "border-transparent bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground hover:text-foreground"}`;

  return (
    <div className="mx-auto max-w-6xl px-5 pt-14 sm:pt-16">
      <Reveal><SectionTitle eyebrow="What's on" title="Events" blurb="Workshops, talks and showcases. Search, filter, and open any event for details." /></Reveal>

      {/* filters */}
      <div className="surface mb-10 flex flex-col gap-4 p-4 sm:p-5">
        <div className="relative">
          <label htmlFor="event-search" className="sr-only">Search events</label>
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <input id="event-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search events…"
            className="h-12 w-full rounded-full border border-input bg-background pl-12 pr-4 text-base text-foreground placeholder:text-muted-foreground" />
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div role="group" aria-label="Filter by type" className="flex flex-wrap gap-2">
            {tags.map((t) => <button key={t} type="button" aria-pressed={tag === t} onClick={() => setTag(t)} className={chip(tag === t)}>{t}</button>)}
          </div>
          <div role="group" aria-label="Filter by status" className="flex gap-2">
            {statuses.map((s) => <button key={s} type="button" aria-pressed={status === s} onClick={() => setStatus(s)} className={chip(status === s)}>{s}</button>)}
          </div>
        </div>
      </div>

      <p className="sr-only" role="status" aria-live="polite">{filtered.length} events shown</p>

      {filtered.length === 0 && (
        <div className="surface flex flex-col items-center gap-3 p-14 text-center">
          <SearchX className="h-10 w-10 text-muted-foreground" aria-hidden="true" />
          <p className="font-display text-xl font-bold">No events match your search</p>
          <button type="button" onClick={() => { setQ(""); setTag("All"); setStatus("All"); }} className="btn-pop rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground">Clear filters</button>
        </div>
      )}

      {upcoming.length > 0 && (
        <section aria-labelledby="up-h" className="mb-16">
          <h2 id="up-h" className="mb-5 font-display text-2xl font-extrabold tracking-tight">Upcoming</h2>
          <div className="space-y-6">
            {upcoming.map((e) => (
              <Reveal key={e.id}>
                <button type="button" onClick={() => setOpen(e)} className="block w-full rounded-[2rem] text-left">
                  <div className="card-rise grid overflow-hidden rounded-[2rem] text-white md:grid-cols-5" style={{ ["--accent-c" as string]: "var(--g-blue)", background: "linear-gradient(135deg, color-mix(in oklab, var(--g-blue) 88%, white), var(--g-blue) 40%, color-mix(in oklab, var(--g-blue) 70%, black))" }}>
                    <img src={eventPhoto(e.title)} alt="" width={800} height={500} loading="lazy" className="h-48 w-full object-cover md:col-span-2 md:h-full" />
                    <div className="flex flex-col gap-4 p-7 sm:p-9 md:col-span-3">
                      <span className="w-fit rounded-full bg-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider">{e.tag} · Sample event</span>
                      <h3 className="font-display text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">{e.title}</h3>
                      <p className="flex flex-wrap gap-x-5 gap-y-1 text-white/95"><span className="inline-flex items-center gap-2"><CalendarDays className="h-4 w-4" aria-hidden="true" />{e.date} · {e.time}</span><span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4" aria-hidden="true" />{e.mode}</span></p>
                      <Countdown iso={e.iso} />
                      <span className="font-semibold underline underline-offset-4">View details &amp; register</span>
                    </div>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {past.length > 0 && (
        <section aria-labelledby="past-h">
          <h2 id="past-h" className="mb-5 font-display text-2xl font-extrabold tracking-tight">Past events</h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {past.map((e, i) => (
              <Reveal key={e.id} delay={(i % 2) * 120}>
                <button type="button" onClick={() => setOpen(e)} className="block h-full w-full rounded-[1.75rem] text-left" aria-label={`${e.title}, ${e.date}. Open details`}>
                  <ColorCard index={i + 1} className="p-3">
                    <div className="relative overflow-hidden rounded-[1.25rem]">
                      <img src={eventPhoto(e.title)} alt="" loading="lazy" width={800} height={500} className="aspect-[16/9] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-semibold text-neutral-900 shadow">{e.tag}</span>
                    </div>
                    <div className="p-4">
                      <div className="flex items-center gap-3 text-sm">
                        <span className="font-semibold">{e.date}</span>
                        <span className="rounded-full bg-black/20 px-2.5 py-0.5 text-xs">{e.mode}</span>
                      </div>
                      <h3 className="mt-2 font-display text-xl font-bold leading-snug">{e.title}</h3>
                      <p className="mt-1 text-sm opacity-95">{e.venue}</p>
                    </div>
                  </ColorCard>
                </button>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <EventDialog event={open} onClose={() => setOpen(null)} />
    </div>
  );
}
