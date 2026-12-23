import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, Check, Info } from "lucide-react";
import { domains, type Domain } from "@/data/domains";
import { Reveal } from "@/components/common/reveal";
import { ArrowLink } from "@/components/common/arrow-link";

export function DomainsPage() {
  return (
    <main>
      <section className="relative overflow-hidden bg-forest py-20 text-primary-foreground md:py-28">
        <div className="absolute -right-20 top-0 size-96 rounded-full border-[70px] border-leaf/10" aria-hidden="true" />
        <div className="container-site relative">
          <p className="eyebrow text-sun">Nos domaines d’intervention</p>
          <h1 className="mt-7 max-w-5xl font-display text-[clamp(4rem,8vw,8rem)] leading-[0.88] tracking-[-0.05em]">Agir sur ce qui<br /><em className="text-sun">nous relie.</em></h1>
          <div className="mt-10 grid gap-7 border-t border-primary-foreground/20 pt-8 md:grid-cols-2">
            <p className="text-lg leading-8 text-primary-foreground/70">Six orientations pour présenter une vision cohérente de la solidarité et du développement.</p>
            <p className="flex gap-3 text-sm leading-7 text-primary-foreground/55"><Info className="mt-1 size-5 shrink-0 text-sun" aria-hidden="true" />Ces domaines sont des propositions éditoriales à valider avec les responsables de SP-ONG. Ils ne constituent pas une liste de programmes déjà opérationnels.</p>
          </div>
        </div>
      </section>
      <section className="bg-background py-20 md:py-28">
        <div className="container-site grid gap-5 md:grid-cols-2">
          {domains.map((domain, index) => {
            const Icon = domain.icon;
            return <Reveal key={domain.slug} delay={index * 0.05}><Link to="/domaines/$domaine" params={{ domaine: domain.slug }} className="group flex h-full min-h-80 flex-col justify-between rounded-[2rem] bg-paper p-8 transition-colors hover:bg-sage md:p-10"><div className="flex items-start justify-between"><Icon className="size-9 text-primary" strokeWidth={1.4} aria-hidden="true" /><span className="font-display text-5xl text-forest/15">{domain.number}</span></div><div className="mt-12"><h2 className="max-w-md font-display text-3xl leading-tight text-forest md:text-4xl">{domain.title}</h2><p className="mt-5 text-sm leading-7 text-muted-foreground">{domain.description}</p><span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-primary">Découvrir cet axe <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true" /></span></div></Link></Reveal>;
          })}
        </div>
      </section>
    </main>
  );
}

export function DomainDetailPage({ domain }: { domain: Domain }) {
  const Icon = domain.icon;
  return (
    <main>
      <section className="bg-sage py-16 md:py-24">
        <div className="container-site">
          <Link to="/domaines-intervention" className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground hover:text-primary"><ArrowLeft className="size-4" aria-hidden="true" />Tous les domaines</Link>
          <div className="mt-12 grid gap-12 lg:grid-cols-[0.25fr_1fr]">
            <Reveal><div className="flex size-28 items-center justify-center rounded-full bg-sun text-forest"><Icon className="size-11" strokeWidth={1.3} aria-hidden="true" /></div><p className="mt-6 font-display text-6xl text-forest/15">{domain.number}</p></Reveal>
            <Reveal delay={0.08}><p className="eyebrow text-primary">Domaine proposé</p><h1 className="mt-6 max-w-4xl font-display text-[clamp(3.5rem,6.5vw,6.5rem)] leading-[0.95] tracking-tight text-forest">{domain.title}</h1><p className="mt-8 max-w-2xl text-lg leading-8 text-muted-foreground">{domain.description}</p></Reveal>
          </div>
        </div>
      </section>
      <section className="bg-background py-20 md:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_0.75fr]">
          <Reveal><p className="eyebrow text-primary">Comprendre cet axe</p><p className="mt-7 font-display text-3xl leading-snug text-forest md:text-4xl">{domain.detail}</p><div className="mt-8 flex gap-3 border-l-2 border-terra pl-5 text-sm leading-7 text-muted-foreground"><Info className="mt-1 size-5 shrink-0 text-terra" aria-hidden="true" />Cette orientation reste soumise à validation. Les actions réalisées seront documentées séparément.</div></Reveal>
          <Reveal delay={0.1} className="rounded-[2rem] bg-forest p-8 text-primary-foreground md:p-10"><h2 className="font-display text-3xl">Trois repères</h2><ul className="mt-7 space-y-5">{domain.actions.map((action) => <li key={action} className="flex gap-3 border-b border-primary-foreground/15 pb-5 text-sm text-primary-foreground/75"><Check className="size-4 shrink-0 text-sun" aria-hidden="true" />{action}</li>)}</ul><ArrowLink to="/contact" light className="mt-8">Poser une question</ArrowLink></Reveal>
        </div>
      </section>
      <section className="bg-paper py-16"><div className="container-site"><p className="eyebrow text-primary">Autres domaines</p><div className="mt-7 flex flex-wrap gap-3">{domains.filter((item) => item.slug !== domain.slug).map((item) => <Link key={item.slug} to="/domaines/$domaine" params={{ domaine: item.slug }} className="rounded-full border border-forest/20 px-5 py-3 text-sm font-semibold text-forest hover:bg-sage">{item.shortTitle}</Link>)}</div></div></section>
    </main>
  );
}
