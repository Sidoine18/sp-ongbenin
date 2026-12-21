import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, Check, Info } from "lucide-react";
const teamImage = { url: "/images/equipe-sp-ong-benin.jpg" };
import type { ContentPageData } from "@/data/pages";
import { events } from "@/data/events";
import { Reveal } from "@/components/common/reveal";
import { BoardSection } from "@/components/common/board-section";
import { RealizationPhotos } from "@/components/common/realization-photos";
import { EventCard } from "@/components/common/event-card";
import { cn } from "@/lib/utils";

export function ContentPage({ page }: { page: ContentPageData }) {
  const darkHero = page.variant === "forest";

  return (
    <main>
      <section className={cn("relative overflow-hidden py-20 md:py-28", darkHero ? "bg-forest text-primary-foreground" : page.variant === "sage" ? "bg-sage text-forest" : "bg-paper text-forest")}>
        <div className={cn("pointer-events-none absolute -right-24 -top-32 size-[28rem] rounded-full border-[60px]", darkHero ? "border-leaf/10" : "border-primary/5")} aria-hidden="true" />
        <div className="container-site relative">
          <Link to="/" className={cn("inline-flex items-center gap-2 text-xs font-semibold", darkHero ? "text-primary-foreground/60 hover:text-sun" : "text-muted-foreground hover:text-primary")}><ArrowLeft className="size-4" aria-hidden="true" />Accueil</Link>
          <div className="mt-12 grid gap-8 lg:grid-cols-[1.35fr_0.65fr] lg:items-end">
            <Reveal>
              <p className={cn("eyebrow", darkHero ? "text-sun" : "text-primary")}>{page.eyebrow}</p>
              <h1 className="mt-7 max-w-5xl font-display text-[clamp(3.6rem,7.5vw,7.6rem)] leading-[0.9] font-medium tracking-[-0.045em]">{page.title}<br /><em className={darkHero ? "text-sun" : "text-primary"}>{page.accent}</em></h1>
            </Reveal>
            <Reveal delay={0.1}><p className={cn("max-w-md text-lg leading-8", darkHero ? "text-primary-foreground/70" : "text-muted-foreground")}>{page.description}</p></Reveal>
          </div>
        </div>
      </section>

      {page.showBoard && <BoardSection />}

      {page.image === "team" && (
        <section className="bg-background py-16 md:py-24">
          <Reveal className="container-site">
            <div className="relative overflow-hidden rounded-[2rem] bg-muted md:rounded-[3rem]">
              <img src={teamImage.url} alt="Cinq membres de SP-ONG réunis en tenue associative" className="max-h-[44rem] w-full object-cover object-center" />
            </div>
          </Reveal>
        </section>
      )}

      <section className="bg-background py-20 md:py-28">
        <div className="container-site">
          {page.note && (
            <Reveal className="mb-16 flex gap-4 border-l-2 border-terra bg-paper p-6 text-sm leading-7 text-muted-foreground md:ml-auto md:max-w-3xl md:p-8">
              <Info className="mt-1 size-5 shrink-0 text-terra" aria-hidden="true" /><p>{page.note}</p>
            </Reveal>
          )}
          <div className="space-y-6">
            {page.blocks.map((block, index) => (
              <Reveal key={block.title} delay={index * 0.05}>
                <article className={cn("grid gap-6 rounded-[2rem] p-7 md:grid-cols-[0.7fr_1.3fr] md:gap-14 md:p-12", index % 2 === 0 ? "bg-paper" : "border border-border bg-background")}>
                  <h2 className="font-display text-3xl leading-tight text-forest md:text-4xl">{block.title}</h2>
                  <div>
                    <p className="text-base leading-8 text-muted-foreground">{block.text}</p>
                    {block.points && <ul className="mt-6 grid gap-3 sm:grid-cols-2">{block.points.map((point) => <li key={point} className="flex gap-3 text-sm leading-6 text-forest"><Check className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />{point}</li>)}</ul>}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {page.showEvents && (
        <section className="bg-paper py-20 md:py-28">
          <div className="container-site"><Reveal><p className="eyebrow text-primary">Actions réalisées</p><h2 className="mt-6 font-display text-4xl text-forest md:text-6xl">Trois activités réalisées en 2026.</h2></Reveal><div className="mt-12 grid gap-8 md:grid-cols-3">{events.map((event, index) => <Reveal key={event.slug} delay={index * 0.05}><EventCard event={event} /></Reveal>)}</div></div>
        </section>
      )}

      {page.showEvents && <RealizationPhotos />}

      <section className="bg-background pb-24 md:pb-32">
        <div className="container-site grid gap-4 md:grid-cols-2">
          {page.related.map((link) => <Link key={link.to} to={link.to} className="group flex min-h-28 items-center justify-between rounded-2xl border border-border p-6 font-display text-2xl text-forest transition-colors hover:border-primary hover:bg-secondary md:p-8">{link.label}<ArrowUpRight className="size-5 shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true" /></Link>)}
        </div>
      </section>
    </main>
  );
}
