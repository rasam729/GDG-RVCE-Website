import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, MapPin } from "lucide-react";
import { GdgLogo } from "@/components/GdgLogo";
import { HeroTitle } from "@/components/HeroTitle";
import { DinoRunner } from "@/components/DinoRunner";
import { ColorCard } from "@/components/ColorCard";
import { Countdown } from "@/components/Countdown";
import { Reveal } from "@/components/Reveal";
import { SectionTitle } from "@/components/SectionTitle";
import { CHAPTER_URL, EMAIL, INSTAGRAM_URL, LINKEDIN_URL, colorAt, domains, eventPhoto, events } from "@/lib/gdg-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "GDG RVCE — Google Developer Groups on Campus" },
      { name: "description", content: "GDG on Campus RV College of Engineering, Bengaluru. Explore, collaborate and build technology with real-world impact." },
      { property: "og:title", content: "GDG RVCE — Google Developer Groups on Campus" },
      { property: "og:description", content: "Workshops, hackathons, study jams and research at RV College of Engineering." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const chips = [
  { t: "</>", c: "var(--g-blue)", cls: "left-[4%] top-[18%]", r: "-8deg", d: "0s" },
  { t: "{ }", c: "var(--g-red)", cls: "right-[5%] top-[14%]", r: "7deg", d: "1s" },
  { t: "AI", c: "var(--g-green)", cls: "left-[9%] top-[58%] hidden sm:block", r: "6deg", d: "2s" },
  { t: "☁", c: "var(--g-yellow)", cls: "right-[8%] top-[54%] hidden sm:block", r: "-6deg", d: "3s" },
];

function Index() {
  const upcoming = events.find((e) => e.upcoming);
  const recaps = events.filter((e) => !e.upcoming);
  return (
    <>
      {/* ---------- HERO ---------- */}
      <section className="relative overflow-hidden">
        <div className="bg-dots pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-g-blue/20 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-24 top-32 h-80 w-80 rounded-full bg-g-yellow/25 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-g-red/10 blur-3xl" aria-hidden="true" />
        {chips.map((c) => (
          <span key={c.t} aria-hidden="true" className={`float-chip pointer-events-none absolute hidden sm:grid h-14 w-14 place-items-center rounded-2xl border border-border bg-card/80 font-mono text-lg font-bold shadow-lg backdrop-blur ${c.cls}`}
            style={{ color: c.c, ["--r" as string]: c.r, ["--d" as string]: c.d }}>{c.t}</span>
        ))}

        <div className="relative mx-auto flex max-w-6xl flex-col items-center px-5 pt-14 text-center sm:pt-20">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-4 py-1.5 text-sm font-medium text-muted-foreground shadow-sm backdrop-blur">
              <span className="live-dot h-2 w-2 rounded-full bg-g-green" aria-hidden="true" />
              Google Developer Groups on Campus
            </span>
          </Reveal>
          <Reveal delay={80}><GdgLogo className="mt-8 h-14 w-28 sm:h-20 sm:w-40" /></Reveal>
          <div className="mt-2"><HeroTitle /></div>
          <Reveal delay={450}>
            <p className="mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl">
              Explore, collaborate and build technology with real-world impact — together at <span className="font-semibold text-foreground">RV College of Engineering, Bengaluru</span>.
            </p>
          </Reveal>
          <Reveal delay={550} className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={CHAPTER_URL} target="_blank" rel="noreferrer" className="btn-pop rounded-full bg-g-blue px-8 py-3.5 font-semibold text-white shadow-lg shadow-g-blue/30">Join us</a>
            <Link to="/events" className="btn-pop rounded-full border border-border bg-card px-8 py-3.5 font-semibold text-foreground shadow-sm">See events</Link>
            <Link to="/team" className="btn-pop rounded-full px-6 py-3.5 font-semibold text-foreground hover:bg-accent">Meet the team →</Link>
          </Reveal>
          <Reveal delay={650}>
            <dl className="mt-10 flex divide-x divide-border rounded-2xl border border-border bg-card/70 py-3 backdrop-blur">
              {[["1127", "Members"], ["11", "Leads"], ["6", "Domains"]].map(([n, l], i) => (
                <div key={l} className="px-3 text-center sm:px-10">
                  <dt className="sr-only">{l}</dt>
                  <dd className="font-display text-2xl font-extrabold sm:text-3xl" style={{ color: colorAt(i) }}>{n}</dd>
                  <p className="text-xs font-medium text-muted-foreground" aria-hidden="true">{l}</p>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <div className="relative mx-auto mt-12 max-w-6xl px-5">
          <div className="surface overflow-hidden">
            <div className="flex items-center gap-2 border-b border-border px-4 py-2.5">
              <span className="h-3 w-3 rounded-full bg-g-red" aria-hidden="true" /><span className="h-3 w-3 rounded-full bg-g-yellow" aria-hidden="true" /><span className="h-3 w-3 rounded-full bg-g-green" aria-hidden="true" />
              <span className="ml-3 font-mono text-xs text-muted-foreground">dino.run — autopilot</span>
            </div>
            <DinoRunner />
          </div>
        </div>
      </section>

      {/* ---------- FEATURED EVENT ---------- */}
      {upcoming && (
        <section className="mx-auto max-w-6xl px-5 pt-24" aria-labelledby="featured">
          <Reveal><SectionTitle eyebrow="Up next" title="Featured event" /></Reveal>
          <Reveal>
            <div className="grid overflow-hidden rounded-[2rem] bg-g-blue text-white shadow-xl shadow-g-blue/20 md:grid-cols-2" style={{ background: "linear-gradient(135deg, color-mix(in oklab, var(--g-blue) 88%, white), var(--g-blue) 40%, color-mix(in oklab, var(--g-blue) 70%, black))" }}>
              <div className="flex flex-col justify-center gap-5 p-8 sm:p-12">
                <span className="w-fit rounded-full bg-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider">{upcoming.tag} · Sample event</span>
                <h3 id="featured" className="font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">{upcoming.title}</h3>
                <p className="flex flex-wrap gap-x-5 gap-y-1 text-white/90"><span className="inline-flex items-center gap-2"><CalendarDays className="h-4 w-4" aria-hidden="true" />{upcoming.date}</span><span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4" aria-hidden="true" />RVCE, Bengaluru</span></p>
                <Countdown iso={upcoming.iso} />
                <Link to="/events" className="btn-pop inline-flex w-fit items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-neutral-900">Details &amp; registration <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              </div>
              <img src={eventPhoto(upcoming.title)} alt="" width={800} height={600} loading="lazy" className="h-full min-h-56 w-full object-cover" />
            </div>
          </Reveal>
        </section>
      )}

      {/* ---------- ABOUT ---------- */}
      <section className="mx-auto max-w-6xl px-5 pt-24">
        <Reveal><SectionTitle eyebrow="Who we are" title="About GDG RVCE" /></Reveal>
        <div className="grid gap-6 md:grid-cols-2">
          <Reveal className="space-y-4 text-lg leading-relaxed text-muted-foreground">
            <p>Google Developer Groups on Campus (GDG) is a global community of developers that's powered by Google, and driven by innovation.</p>
            <p>As one of the leading developer communities on campus, GDG RVCE serves as a platform for students to explore, collaborate, and build technology-driven solutions with real-world impact.</p>
            <p>The club embodies Google's ethos of learning and building great things, and stands as a space where creativity meets technical excellence.</p>
          </Reveal>
          <Reveal delay={150}>
            <div className="rounded-[2rem] gdg-gradient-animated p-[3px]">
              <div className="rounded-[calc(2rem-3px)] bg-background p-8 sm:p-10">
                <h3 className="font-display text-2xl font-extrabold tracking-tight text-foreground">Bridging learning and application</h3>
                <p className="mt-3 text-muted-foreground">Through workshops, hackathons, study jams, and research-driven initiatives, we empower members to enhance their technical and professional skills while staying connected with the worldwide Google Developer network.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- DOMAINS ---------- */}
      <section className="mx-auto max-w-6xl px-5 pt-24">
        <Reveal><SectionTitle eyebrow="What we build" title="Our domains" /></Reveal>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {domains.map((d, i) => (
            <Reveal key={d.name} delay={i * 70}>
              <ColorCard index={i} className="p-7">
                <p className="font-display text-5xl font-black opacity-30">0{i + 1}</p>
                <h3 className="mt-4 font-display text-2xl font-bold leading-tight">{d.name}</h3>
                <p className="mt-2 text-sm opacity-95">{d.blurb}</p>
              </ColorCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- RECAPS ---------- */}
      <section className="mx-auto max-w-6xl px-5 pt-24">
        <Reveal><SectionTitle eyebrow="Relive it" title="Latest recaps" /></Reveal>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {recaps.map((e, i) => (
            <Reveal key={e.id} delay={i * 80}>
              <ColorCard index={i + 1} className="p-3">
                <img src={eventPhoto(e.title)} alt="" loading="lazy" width={800} height={500} className="aspect-[4/3] w-full rounded-[1.25rem] object-cover" />
                <div className="p-3 pb-2">
                  <p className="text-sm font-semibold opacity-95">{e.date}</p>
                  <h3 className="mt-1 font-display font-bold leading-snug">{e.title}</h3>
                </div>
              </ColorCard>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-8 text-center">
          <Link to="/events" className="btn-pop inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 font-semibold text-primary-foreground">All events <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </Reveal>
      </section>

      {/* ---------- COMMUNITY LINKS + CTA ---------- */}
      <section className="mx-auto max-w-6xl px-5 pt-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] gdg-gradient-animated p-10 text-center text-white sm:p-16">
            <div className="pointer-events-none absolute inset-0 bg-black/25" aria-hidden="true" />
            <div className="relative">
              <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl">Nurturing the next generation of innovators</h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-white/95">Join a culture of curiosity and problem-solving at RVCE.</p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <a href={CHAPTER_URL} target="_blank" rel="noreferrer" className="btn-pop rounded-full bg-white px-7 py-3 font-semibold text-neutral-900">Become a member</a>
                <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="btn-pop rounded-full border border-white/70 px-6 py-3 font-semibold">Instagram</a>
                <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className="btn-pop rounded-full border border-white/70 px-6 py-3 font-semibold">LinkedIn</a>
                <a href={`mailto:${EMAIL}`} className="btn-pop rounded-full border border-white/70 px-6 py-3 font-semibold">Email</a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
