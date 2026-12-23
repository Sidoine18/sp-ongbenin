import { EventCard } from "@/components/common/event-card";
import { events } from "@/data/events";

export function EventsPage() {
  return (
    <main>
      <section className="bg-forest py-20 text-primary-foreground md:py-28">
        <div className="container-site">
          <p className="eyebrow text-sun">Nos événements</p>
          <h1 className="mt-7 max-w-5xl font-display text-[clamp(3.4rem,7vw,7rem)] leading-[0.95]">
            2026, une année
            <br />
            <em className="text-sun">d’engagement partagé.</em>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-primary-foreground/75">
            Un congrès, une journée de dotation de kits scolaires et une activité de Noël : trois
            rencontres réalisées par SP-ONG au service de la vie associative et de la solidarité.
          </p>
        </div>
      </section>
      <section className="bg-background py-20 md:py-28">
        <div className="container-site">
          <p className="eyebrow text-primary">Calendrier des activités réalisées</p>
          <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-3">
            {events.map((event) => (
              <EventCard key={event.slug} event={event} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
