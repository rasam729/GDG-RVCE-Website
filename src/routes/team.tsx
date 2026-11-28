import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Github, Linkedin } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionTitle } from "@/components/SectionTitle";
import { ColorCard } from "@/components/ColorCard";
import { LINKEDIN_URL, team, teamPhoto } from "@/lib/gdg-data";

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: "Team — GDG RVCE" },
      { name: "description", content: "Meet the organizers and domain leads of GDG on Campus RVCE." },
      { property: "og:title", content: "Team — GDG RVCE" },
      { property: "og:description", content: "Meet the organizers and domain leads of GDG on Campus RVCE." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TeamPage,
});

const groups = ["All", "Organizers", "Leads"] as const;

function TeamPage() {
  const [g, setG] = useState<(typeof groups)[number]>("All");
  const shown = team.map((m, i) => ({ m, i })).filter(({ m }) => g === "All" || m.group === g);
  return (
    <div className="mx-auto max-w-6xl px-5 pt-14 sm:pt-16">
      <Reveal><SectionTitle eyebrow="The people" title="Meet the team" blurb="The organizers and domain leads who keep GDG RVCE running. Names, photos and bios are sample content." /></Reveal>
      <div role="group" aria-label="Filter team" className="mb-8 flex gap-2">
        {groups.map((x) => (
          <button key={x} type="button" aria-pressed={g === x} onClick={() => setG(x)}
            className={`rounded-full border px-5 py-2 text-sm font-medium transition-colors ${g === x ? "border-transparent bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground hover:text-foreground"}`}>{x}</button>
        ))}
      </div>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {shown.map(({ m, i }, k) => (
          <li key={m.name}>
            <Reveal delay={(k % 4) * 90} className="h-full">
              <ColorCard index={i} className="flex flex-col p-6">
                <img src={teamPhoto(i)} alt={`Portrait of ${m.name}`} loading="lazy" width={300} height={300}
                  className="h-24 w-24 rounded-full object-cover ring-4 ring-white/50 shadow-lg transition-transform duration-300 group-hover:scale-110" />
                <h3 className="mt-5 font-display text-lg font-bold leading-tight">{m.name}</h3>
                <p className="mt-1 text-sm font-semibold opacity-95">{m.role}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed opacity-95">{m.bio}</p>
                <div className="mt-5 flex gap-2">
                  {[[Linkedin, "LinkedIn"], [Github, "GitHub"]].map(([Icon, label]) => {
                    const I = Icon as typeof Linkedin;
                    return (
                      <a key={String(label)} href={LINKEDIN_URL} target="_blank" rel="noreferrer" aria-label={`${m.name} on ${String(label)}`}
                        className="btn-pop grid h-10 w-10 place-items-center rounded-full bg-black/20 backdrop-blur hover:bg-black/30"><I className="h-4 w-4" aria-hidden="true" /></a>
                    );
                  })}
                </div>
              </ColorCard>
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  );
}
