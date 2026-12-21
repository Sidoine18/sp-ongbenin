import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, ArrowUpRight, HandHeart, HeartHandshake, MapPin, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
const teamImage = { url: "/images/noel-solidaire-la-providence-ikm.jpg" };
import { BoardSection } from "@/components/common/board-section";
import { domains } from "@/data/domains";
import { events, galleryItems } from "@/data/events";
import { site } from "@/data/site";
import { Reveal } from "@/components/common/reveal";
import { ArrowLink } from "@/components/common/arrow-link";
import { EventCard } from "@/components/common/event-card";
import { HeroMedia } from "./hero-media";

export function HomePage() {
  const reduceMotion = useReducedMotion();
  const entrance = (delay: number) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 45 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <main>
      <section className="relative flex min-h-[46rem] h-[90svh] max-h-[64rem] items-end overflow-hidden text-primary-foreground">
        <HeroMedia />

        <div className="container-site relative z-10 pb-16 pt-36 md:pb-14">
          <motion.p {...entrance(0.15)} className="eyebrow mb-5 text-sun">ONG Secours Populaire · Bohicon, Bénin</motion.p>
          <motion.h1 {...entrance(0.25)} className="max-w-6xl font-display text-[clamp(3.7rem,8vw,8rem)] leading-[0.94] font-medium tracking-[-0.055em]">
            Agir ensemble,<br /><em className="text-sun">changer des vies.</em>
          </motion.h1>
          <motion.div {...entrance(0.42)} className="mt-10 grid items-end gap-7 md:grid-cols-[1fr_auto] md:pl-[20%]">
            <p className="max-w-md text-base leading-7 text-primary-foreground/80 md:text-lg">Une organisation béninoise engagée dans la solidarité et le développement, avec les communautés et pour les communautés.</p>
            <div className="flex flex-wrap gap-3">
              <Link to="/a-propos" className="inline-flex min-h-13 items-center gap-3 rounded-full bg-sun px-6 text-sm font-bold text-forest transition-transform duration-300 hover:-translate-y-1">Découvrir notre engagement <ArrowUpRight className="size-4" aria-hidden="true" /></Link>
              <Link to="/nous-rejoindre" className="inline-flex min-h-13 items-center rounded-full border border-primary-foreground/40 px-6 text-sm font-bold text-primary-foreground backdrop-blur-sm transition-colors hover:bg-primary-foreground hover:text-forest">Nous rejoindre</Link>
            </div>
          </motion.div>
          <motion.div {...entrance(0.58)} className="mt-12 flex items-center justify-between border-t border-primary-foreground/20 pt-5 text-xs text-primary-foreground/60">
            <span className="inline-flex items-center gap-2"><MapPin className="size-4 text-sun" aria-hidden="true" />Bohicon · Bénin</span>
            <a href="#notre-engagement" className="inline-flex items-center gap-3 uppercase tracking-[0.15em] transition-colors hover:text-sun">Descendre pour découvrir <ArrowDown className="size-4" aria-hidden="true" /></a>
          </motion.div>
        </div>
      </section>

      <section id="notre-engagement" className="bg-background py-24 md:py-36">
        <div className="container-site grid gap-12 lg:grid-cols-[0.65fr_1.7fr]">
          <Reveal><p className="eyebrow text-primary">Notre raison d’agir</p></Reveal>
          <Reveal delay={0.08}>
            <p className="max-w-5xl font-display text-[clamp(2.8rem,5.4vw,5.6rem)] leading-[1.03] tracking-[-0.035em] text-forest">La solidarité n’est pas un mot.<br /><em className="text-primary">C’est un mouvement</em> qui commence entre nous.</p>
            <div className="mt-10 grid gap-7 border-t border-border pt-8 md:grid-cols-2">
              <p className="text-base leading-8 text-muted-foreground">SP-ONG porte une vision de l’engagement où les personnes ne sont pas de simples bénéficiaires, mais des acteurs de leur avenir et de celui de leur communauté.</p>
              <p className="text-base leading-8 text-muted-foreground">Notre rôle : créer des liens, faire circuler les énergies et donner aux initiatives le cadre nécessaire pour grandir avec clarté.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="overflow-hidden bg-paper py-20 md:py-32">
        <div className="container-site grid items-center gap-16 lg:grid-cols-[1.08fr_0.92fr]">
          <Reveal className="relative min-h-[28rem] md:min-h-[40rem]">
            <div className="rounded-[2rem] absolute inset-0 overflow-hidden bg-sage">
              <img src={teamImage.url} alt="SP-ONG et les enfants réunis à La Providence IKM" loading="lazy" className="size-full object-cover" />
            </div>
            <div className="absolute -bottom-4 right-0 flex size-36 items-center justify-center rounded-full bg-sun text-center text-forest shadow-xl md:size-44">
              <p className="font-display text-xl leading-tight md:text-2xl">Solidarité<br /><em>&</em><br />Développement</p>
            </div>
            <svg className="absolute -left-4 -top-6 w-32 text-primary" viewBox="0 0 120 50" fill="none" aria-hidden="true"><path d="M3 44C24 9 54 1 114 8M14 48C37 20 60 16 104 17" stroke="currentColor" strokeWidth="2" /></svg>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow text-primary">Qui sommes-nous ?</p>
            <h2 className="mt-6 font-display text-5xl leading-[1.03] tracking-tight text-forest md:text-7xl">Une organisation.<br /><em>Des liens.</em><br />Un élan commun.</h2>
            <p className="mt-8 text-lg leading-8 text-muted-foreground">Basée à Bohicon, l’ONG Secours Populaire – SP-ONG inscrit son identité dans la rencontre entre engagement humain et développement.</p>
            <p className="mt-5 leading-7 text-muted-foreground">Notre site présente nos activités réalisées et offre à chacun une porte d’entrée pour s’engager aux côtés de SP-ONG.</p>
            <ArrowLink to="/a-propos" className="mt-8">Découvrir SP-ONG</ArrowLink>
          </Reveal>
        </div>
      </section>

      <BoardSection showLink />

      <section className="relative overflow-hidden bg-forest py-24 text-primary-foreground md:py-36">
        <div className="pointer-events-none absolute -right-40 -top-40 size-[32rem] rounded-full border-[80px] border-leaf/10" aria-hidden="true" />
        <div className="container-site relative">
          <Reveal className="grid gap-8 md:grid-cols-[1fr_0.65fr] md:items-end">
            <div><p className="eyebrow text-sun">Nos domaines d’intervention</p><h2 className="mt-6 max-w-3xl font-display text-5xl leading-[1.02] md:text-7xl">Six terrains pour<br /><em className="text-sun">une même énergie.</em></h2></div>
            <p className="text-sm leading-7 text-primary-foreground/60">Six axes pour structurer l’action de SP-ONG auprès des communautés.</p>
          </Reveal>
          <div className="mt-16 border-t border-primary-foreground/20">
            {domains.map((domain, index) => {
              const Icon = domain.icon;
              return (
                <Reveal key={domain.slug} delay={index * 0.04}>
                  <Link to="/domaines/$domaine" params={{ domaine: domain.slug }} className="group grid gap-4 border-b border-primary-foreground/20 py-7 md:grid-cols-[0.15fr_0.8fr_1.2fr_auto] md:items-center md:py-9">
                    <span className="text-xs font-bold text-sun">{domain.number}</span>
                    <span className="flex items-center gap-4 font-display text-2xl leading-tight md:text-3xl"><Icon className="size-6 shrink-0 text-leaf" aria-hidden="true" />{domain.shortTitle}</span>
                    <span className="max-w-xl text-sm leading-6 text-primary-foreground/55">{domain.description}</span>
                    <span className="hidden size-11 items-center justify-center rounded-full border border-primary-foreground/25 transition-all group-hover:border-sun group-hover:bg-sun group-hover:text-forest md:flex"><ArrowUpRight className="size-4" aria-hidden="true" /></span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
          <ArrowLink to="/domaines-intervention" light className="mt-10">Explorer tous les domaines</ArrowLink>
        </div>
      </section>

      <section className="relative overflow-hidden bg-sun py-24 text-forest md:py-36">
        <div className="container-site relative z-10">
          <Reveal className="mx-auto max-w-5xl text-center">
            <HeartHandshake className="mx-auto size-10" strokeWidth={1.4} aria-hidden="true" />
            <p className="mt-8 font-display text-[clamp(3rem,6.4vw,6.5rem)] leading-[0.98] tracking-[-0.04em]">Derrière chaque initiative,<br />il y a d’abord <em>une rencontre.</em></p>
            <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-forest/75">Écouter. Comprendre. Se mobiliser. L’engagement humain ne se résume pas à des chiffres : il se construit dans la qualité des liens et la réalité des gestes.</p>
          </Reveal>
        </div>
        <svg className="absolute -bottom-20 left-0 w-full text-forest/10" viewBox="0 0 1440 170" fill="none" aria-hidden="true"><path d="M-40 138C251 10 458 194 733 82C1012-32 1180 174 1494 31" stroke="currentColor" strokeWidth="55" /></svg>
      </section>

      <section className="bg-background py-24 md:py-36">
        <div className="container-site">
          <Reveal className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
            <div><p className="eyebrow text-primary">Actions réalisées</p><h2 className="mt-6 font-display text-5xl leading-tight text-forest md:text-7xl">Des actions<br /><em>qui mobilisent.</em></h2></div>
            <ArrowLink to="/projets">Toutes les initiatives</ArrowLink>
          </Reveal>
          <div className="mt-14 grid gap-x-7 gap-y-14 md:grid-cols-3">
            {events.map((event, index) => <Reveal key={event.slug} delay={index * 0.07} className={index === 1 ? "md:pt-20" : ""}><EventCard event={event} /></Reveal>)}
          </div>
        </div>
      </section>

      <section className="bg-paper py-24 md:py-32">
        <div className="container-site grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
          <Reveal>
            <p className="eyebrow text-primary">Le fil de SP-ONG</p>
            <h2 className="mt-6 font-display text-5xl leading-tight text-forest md:text-6xl">Actualités<br /><em>& vie associative.</em></h2>
            <p className="mt-6 max-w-sm leading-7 text-muted-foreground">Retrouvez les activités de SP-ONG et les temps forts de notre engagement en 2026.</p>
            <ArrowLink to="/actualites" className="mt-8">Toutes les actualités</ArrowLink>
          </Reveal>
          <div className="border-t border-forest/20">
            {events.map((event, index) => (
              <Reveal key={event.slug} delay={index * 0.05}>
                <Link to="/actualites/$slug" params={{ slug: event.slug }} className="group grid gap-3 border-b border-forest/20 py-7 sm:grid-cols-[0.35fr_1fr_auto] sm:items-center">
                  <time dateTime={event.isoDate} className="text-xs font-bold uppercase tracking-[0.12em] text-primary">{event.date}</time>
                  <h3 className="font-display text-2xl text-forest group-hover:text-primary">{event.shortTitle}</h3>
                  <ArrowUpRight className="hidden size-5 text-forest transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 sm:block" aria-hidden="true" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background py-24 md:py-32">
        <div className="container-site">
          <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div><p className="eyebrow text-primary">En images</p><h2 className="mt-6 font-display text-5xl text-forest md:text-7xl">Visages, gestes,<br /><em>vie associative.</em></h2></div>
            <ArrowLink to="/galerie">Ouvrir la galerie</ArrowLink>
          </Reveal>
          <div className="mt-12 grid auto-rows-[13rem] grid-cols-2 gap-3 md:auto-rows-[18rem] md:grid-cols-4">
            {galleryItems.slice(0, 5).map((item, index) => (
              <Link key={item.src} to="/galerie" className={`group relative overflow-hidden rounded-2xl ${index === 0 ? "col-span-2 row-span-2" : ""} ${index === 1 ? "md:col-span-2" : ""}`}>
                <img src={item.src} alt={item.alt} loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-forest/85 to-transparent px-4 pb-4 pt-12 text-xs font-semibold text-primary-foreground">{item.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-sage py-24 md:py-32">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_0.85fr] lg:items-center">
          <Reveal>
            <p className="eyebrow text-primary">Membres & bénévoles</p>
            <h2 className="mt-6 max-w-3xl font-display text-5xl leading-[1.02] text-forest md:text-7xl">Et si votre engagement trouvait ici <em>un nouveau chemin ?</em></h2>
          </Reveal>
          <Reveal delay={0.1} className="rounded-[2rem] bg-background p-7 shadow-xl shadow-forest/5 md:p-10">
            <HandHeart className="size-9 text-primary" strokeWidth={1.5} aria-hidden="true" />
            <h3 className="mt-6 font-display text-3xl text-forest">Apportez votre temps,<br />vos idées ou vos compétences.</h3>
            <p className="mt-5 leading-7 text-muted-foreground">Commencez par un échange. Précisez vos envies et vos disponibilités pour découvrir les modalités d’engagement auprès de SP-ONG.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/adhesion" className="rounded-full bg-primary px-5 py-3 text-sm font-bold text-primary-foreground">Devenir membre</Link>
              <Link to="/devenir-benevole" className="rounded-full border border-forest/25 px-5 py-3 text-sm font-bold text-forest">Devenir bénévole</Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-background py-24 md:py-32">
        <div className="container-site grid gap-12 md:grid-cols-[0.75fr_1.25fr] md:items-center">
          <Reveal><Sparkles className="size-10 text-terra" strokeWidth={1.3} aria-hidden="true" /><p className="eyebrow mt-7 text-primary">Partenariats</p></Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display text-4xl leading-tight text-forest md:text-6xl">Les belles initiatives grandissent quand les forces <em>se relient.</em></h2>
            <div className="mt-7 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <p className="max-w-xl leading-7 text-muted-foreground">Institutions, organisations, entreprises et acteurs éducatifs peuvent proposer une collaboration. Construisons ensemble des actions utiles.</p>
              <Link to="/partenariats" className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-primary">Proposer un partenariat <ArrowRight className="size-4" aria-hidden="true" /></Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden bg-primary py-24 text-primary-foreground md:py-36">
        <div className="pointer-events-none absolute -left-24 -top-24 size-72 rounded-full border-[45px] border-sun/25" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-40 right-0 size-[30rem] rounded-full border border-primary-foreground/20" aria-hidden="true" />
        <Reveal className="container-site relative text-center">
          <p className="eyebrow justify-center text-sun">Le prochain geste peut être le vôtre</p>
          <h2 className="mx-auto mt-7 max-w-5xl font-display text-[clamp(3.5rem,7vw,7rem)] leading-[0.95] tracking-tight">Ensemble, faisons<br /><em className="text-sun">grandir la solidarité.</em></h2>
          <p className="mx-auto mt-7 max-w-xl text-lg leading-8 text-primary-foreground/75">Une question, une compétence à partager, une envie de collaborer ? Le premier pas commence par une conversation.</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link to="/nous-rejoindre" className="rounded-full bg-sun px-7 py-4 text-sm font-bold text-forest transition-transform hover:-translate-y-1">Nous rejoindre</Link>
            <a href={`mailto:${site.email}`} className="rounded-full border border-primary-foreground/35 px-7 py-4 text-sm font-bold transition-colors hover:bg-primary-foreground hover:text-forest">Écrire à SP-ONG</a>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
