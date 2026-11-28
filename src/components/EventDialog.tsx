import { CalendarDays, Clock, MapPin, ExternalLink } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Countdown } from "@/components/Countdown";
import { CHAPTER_URL, eventPhoto, type GdgEvent } from "@/lib/gdg-data";

export function EventDialog({ event, onClose }: { event: GdgEvent | null; onClose: () => void }) {
  return (
    <Dialog open={!!event} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-h-[92vh] max-w-2xl overflow-y-auto rounded-3xl border-border bg-card p-0 text-card-foreground">
        {event && (
          <>
            <div className="relative">
              <img src={eventPhoto(event.title)} alt="" width={800} height={400} className="aspect-[2/1] w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <span className="absolute left-5 top-5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-neutral-900">{event.tag}</span>
            </div>
            <div className="space-y-5 p-6 sm:p-8">
              <div>
                <DialogTitle className="font-display text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">{event.title}</DialogTitle>
                <DialogDescription className="mt-3 text-base text-muted-foreground">{event.summary}</DialogDescription>
              </div>
              <ul className="grid gap-3 sm:grid-cols-2">
                {[
                  [CalendarDays, "Date", event.date],
                  [Clock, "Time", event.time],
                  [MapPin, event.mode === "Online" ? "Online" : "Venue", event.venue],
                ].map(([Icon, label, value], i) => {
                  const I = Icon as typeof CalendarDays;
                  return (
                    <li key={String(label)} className={`flex items-start gap-3 rounded-2xl bg-muted p-4 ${i === 2 ? "sm:col-span-2" : ""}`}>
                      <I className="mt-0.5 h-5 w-5 shrink-0 text-g-blue dark:text-[oklch(0.78_0.13_259)]" aria-hidden="true" />
                      <div><p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{String(label)}</p><p className="font-medium">{String(value)}</p></div>
                    </li>
                  );
                })}
              </ul>
              {event.upcoming && <Countdown iso={event.iso} tone="dark" />}
              <a href={CHAPTER_URL} target="_blank" rel="noreferrer" className="btn-pop inline-flex items-center gap-2 rounded-full bg-g-blue px-6 py-3 font-semibold text-white">
                {event.upcoming ? "Register on the chapter page" : "View on the chapter page"} <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
