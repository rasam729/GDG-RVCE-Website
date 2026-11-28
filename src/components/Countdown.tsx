import { useEffect, useState } from "react";

export function Countdown({ iso, tone = "light" }: { iso: string; tone?: "light" | "dark" }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const diff = now === null ? 0 : Math.max(0, new Date(iso).getTime() - now);
  const parts = [
    ["Days", Math.floor(diff / 864e5)],
    ["Hrs", Math.floor(diff / 36e5) % 24],
    ["Min", Math.floor(diff / 6e4) % 60],
    ["Sec", Math.floor(diff / 1e3) % 60],
  ] as const;
  return (
    <div role="timer" aria-label="Time until the event starts" className="flex gap-2">
      {parts.map(([l, v]) => (
        <div key={l} className={`min-w-14 rounded-2xl px-3 py-2 text-center ${tone === "light" ? "bg-white/20 backdrop-blur" : "bg-muted"}`}>
          <p className="font-display text-2xl font-extrabold tabular-nums leading-none">{now === null ? "--" : String(v).padStart(2, "0")}</p>
          <p className="mt-1 text-[10px] font-semibold uppercase tracking-wider opacity-80">{l}</p>
        </div>
      ))}
    </div>
  );
}
