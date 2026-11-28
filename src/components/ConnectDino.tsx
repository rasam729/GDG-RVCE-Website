import { Instagram, Linkedin, Mail } from "lucide-react";
import { DINO_BODY, LEGS_A } from "./dino-sprites";
import { EMAIL, INSTAGRAM_URL, LINKEDIN_URL } from "@/lib/gdg-data";

const map = [...DINO_BODY, ...LEGS_A];
const links = [
  { label: "LinkedIn", href: LINKEDIN_URL, Icon: Linkedin, bg: "bg-g-blue", fg: "text-white" },
  { label: "Instagram", href: INSTAGRAM_URL, Icon: Instagram, bg: "bg-g-red", fg: "text-white" },
  { label: "Email", href: `mailto:${EMAIL}`, Icon: Mail, bg: "bg-g-yellow", fg: "text-neutral-900" },
];

const Cactus = ({ x, c, h = 1 }: { x: number; c: string; h?: number }) => (
  <g transform={`translate(${x} ${46 - 26 * h})`} fill={c}>
    <rect x="6" y="0" width="6" height={26 * h} rx="3" />
    <rect x="0" y={9 * h} width="4" height={9 * h} rx="2" /><rect x="0" y={15 * h} width="9" height="4" rx="2" />
    <rect x="14" y={5 * h} width="4" height={9 * h} rx="2" /><rect x="9" y={11 * h} width="9" height="4" rx="2" />
  </g>
);

export function ConnectDino() {
  return (
    <div className="group relative flex w-full flex-col items-center">
      {/* social icons pop up above the dino on hover or keyboard focus */}
      <div className="pointer-events-none absolute bottom-full mb-2 flex translate-y-3 items-center gap-3 rounded-full border border-border bg-card px-4 py-3 opacity-0 shadow-xl transition duration-300 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:translate-y-0 group-focus-within:opacity-100">
        {links.map(({ label, href, Icon, bg, fg }) => (
          <a key={label} href={href} target={label === "Email" ? undefined : "_blank"} rel="noreferrer" aria-label={label} title={label}
            className={`btn-pop grid h-12 w-12 place-items-center rounded-full ${bg} ${fg} shadow-md`}>
            <Icon className="h-5 w-5" aria-hidden="true" />
          </a>
        ))}
      </div>
      <button type="button" aria-label="Connect with us: show social links" className="dino-bob relative z-10 cursor-pointer text-foreground">
        <svg viewBox="0 0 20 18" width="72" height="64" shapeRendering="crispEdges" aria-hidden="true">
          {map.flatMap((row, r) => [...row].map((ch, c) => (ch === "#" ? <rect key={`${r}-${c}`} x={c} y={r} width="1" height="1" fill="currentColor" /> : null)))}
        </svg>
      </button>
      {/* ground strip with cacti */}
      <svg viewBox="0 0 600 50" className="-mt-1 h-12 w-full max-w-3xl" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
        <Cactus x={70} c="var(--g-green)" /><Cactus x={140} c="var(--g-red)" h={0.75} />
        <Cactus x={440} c="var(--g-blue)" h={0.85} /><Cactus x={515} c="var(--g-yellow)" />
        <line x1="0" y1="47" x2="600" y2="47" stroke="var(--border)" strokeWidth="2" strokeDasharray="6 10" />
      </svg>
      <span className="mt-2 text-xs font-semibold text-muted-foreground">Hover or tap the dino to connect</span>
    </div>
  );
}
