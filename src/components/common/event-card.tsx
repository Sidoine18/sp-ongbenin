import { Link } from "@tanstack/react-router";
import { ArrowUpRight, CalendarDays, MapPin } from "lucide-react";
import type { EventItem } from "@/data/events";
import { cn } from "@/lib/utils";

export function EventCard({ event, className }: { event: EventItem; className?: string }) {
  return (
    <article className={cn("group", className)}>
      <Link to="/actualites/$slug" params={{ slug: event.slug }} className="block">
        <div className="relative overflow-hidden rounded-[1.75rem] bg-muted">
          <img src={event.image} alt={event.alt} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]" />
          <span className="absolute left-4 top-4 rounded-full bg-background/95 px-3 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.14em] text-forest backdrop-blur-sm">Activité réalisée</span>
        </div>
        <div className="pt-6">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">{event.category}</p>
          <h3 className="mt-3 font-display text-3xl leading-tight text-forest transition-colors group-hover:text-primary">{event.title}</h3>
          <p className="mt-4 text-sm leading-6 text-muted-foreground">{event.description}</p>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-forest/75">
            <span className="inline-flex items-center gap-2"><CalendarDays className="size-4 text-primary" aria-hidden="true" />{event.date} · {event.time}</span>
            <span className="inline-flex items-center gap-2"><MapPin className="size-4 text-primary" aria-hidden="true" />{event.place}</span>
          </div>
          <span className="mt-5 inline-flex items-center gap-2 border-b border-forest/25 pb-1 text-sm font-bold text-forest">Découvrir l’activité <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" /></span>
        </div>
      </Link>
    </article>
  );
}
