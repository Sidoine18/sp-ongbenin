import { YouTubeEmbed } from "@/components/common/youtube-embed";
import { site } from "@/data/site";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, CalendarDays, Clock, MapPin } from "lucide-react";
import { events, type EventItem } from "@/data/events";
import { RealizationPhotos } from "@/components/common/realization-photos";
import { EventCard } from "@/components/common/event-card";
import { Reveal } from "@/components/common/reveal";

export function NewsPage() {
  return (
    <main>
      <section className="bg-paper py-20 md:py-28"><div className="container-site"><p className="eyebrow text-primary">Actualités & vie associative</p><div className="mt-7 grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-end"><h1 className="font-display text-[clamp(4rem,8vw,8rem)] leading-[0.9] tracking-[-0.05em] text-forest">Le fil de<br /><em>notre engagement.</em></h1><p className="text-lg leading-8 text-muted-foreground">Découvrez les activités réalisées par SP-ONG en 2026 : vie associative, éducation et solidarité.</p></div></div></section>
      <section className="bg-background py-20 md:py-28"><div className="container-site grid gap-x-8 gap-y-14 md:grid-cols-3">{events.map((event, index) => <Reveal key={event.slug} delay={index * 0.06}><EventCard event={event} /></Reveal>)}</div></section>
    </main>
  );
}

export function NewsDetailPage({ event }: { event: EventItem }) {
  const otherEvents = events.filter((item) => item.slug !== event.slug);
  return (
    <main>
      <article>
        <header className="bg-paper py-14 md:py-20"><div className="container-site"><Link to="/actualites" className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground hover:text-primary"><ArrowLeft className="size-4" aria-hidden="true" />Toutes les actualités</Link><div className="mt-12 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center"><Reveal><p className="eyebrow text-primary">{event.category} · Activité réalisée</p><h1 className="mt-7 font-display text-[clamp(3.4rem,6vw,6.5rem)] leading-[0.95] tracking-tight text-forest">{event.title}</h1><p className="mt-7 max-w-xl text-lg leading-8 text-muted-foreground">{event.description}</p></Reveal><Reveal delay={0.1}><img src={event.image} alt={event.alt} className="w-full rounded-[2rem] object-cover shadow-2xl shadow-forest/10" /></Reveal></div></div></header>
        <div className="bg-background py-16 md:py-24"><div className="container-site grid gap-12 lg:grid-cols-[0.65fr_1.35fr]"><aside><h2 className="text-xs font-bold uppercase tracking-[0.16em] text-primary">Informations pratiques</h2><ul className="mt-6 space-y-5 text-sm text-forest"><li className="flex gap-3"><CalendarDays className="size-5 shrink-0 text-primary" aria-hidden="true" /><span><strong className="block">Date</strong><time dateTime={event.isoDate}>{event.date}</time></span></li><li className="flex gap-3"><Clock className="size-5 shrink-0 text-primary" aria-hidden="true" /><span><strong className="block">Heure</strong>{event.time}</span></li><li className="flex gap-3"><MapPin className="size-5 shrink-0 text-primary" aria-hidden="true" /><span><strong className="block">Lieu</strong>{event.place}</span></li></ul><Link to="/contact" className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-primary">Demander une information <ArrowUpRight className="size-4" aria-hidden="true" /></Link></aside><div><h2 className="font-display text-4xl text-forest">Une action réalisée par SP-ONG</h2><p className="mt-6 text-base leading-8 text-muted-foreground">{event.report}</p>{event.slug === "premier-congres-formation-membres" && <div className="mt-8 rounded-2xl bg-paper p-7"><h3 className="font-display text-2xl text-forest">Thème du congrès</h3><p className="mt-3 leading-7 text-muted-foreground">« Leadership associatif, solidarité et développement communautaire ». L’invitation identifie Brice AGBLOMENOU comme Président du Conseil d’Administration.</p></div>}{event.slug === "journee-dotation-kits-scolaires" && <div className="mt-8 rounded-2xl bg-paper p-7"><h3 className="font-display text-2xl text-forest">Une action en faveur des enfants</h3><p className="mt-3 leading-7 text-muted-foreground">Des enfants en situation d’extrême précarité, à l’EPP Mougnon Centre, dans l’arrondissement de Mougnon, commune de Djidja.</p></div>}</div></div></div>
      </article>
      {event.video && (
        <section className="bg-background py-16 md:py-20"><div className="container-site max-w-4xl"><h2 className="font-display text-4xl text-forest">Revivre l’événement en vidéo</h2><div className="mt-8"><YouTubeEmbed id={event.video.id} title={event.video.title} /></div><a href={site.youtube} target="_blank" rel="noopener noreferrer" className="mt-6 inline-block text-sm font-semibold text-primary underline">Voir toutes nos vidéos sur YouTube</a></div></section>
      )}
      <RealizationPhotos eventSlug={event.slug} />
      <section className="bg-paper py-20"><div className="container-site"><h2 className="font-display text-4xl text-forest">À lire également</h2><div className="mt-10 grid gap-8 md:grid-cols-2">{otherEvents.map((item) => <EventCard key={item.slug} event={item} />)}</div></div></section>
    </main>
  );
}
