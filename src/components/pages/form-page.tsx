import { Facebook, Mail, MapPin, Phone } from "lucide-react";
import { EngagementForm } from "@/components/forms/engagement-form";
import type { FormKind } from "@/lib/forms";
import { site } from "@/data/site";
import { Reveal } from "@/components/common/reveal";

const intros: Record<FormKind, { eyebrow: string; title: string; accent: string; description: string; note: string }> = {
  contact: { eyebrow: "Contact", title: "Commençons par", accent: "une conversation.", description: "Une question, une proposition ou un besoin d’information ? Écrivez à SP-ONG.", note: "Nous vous répondrons via les coordonnées que vous laissez dans votre message." },
  member: { eyebrow: "Devenir membre", title: "Faire partie", accent: "du mouvement.", description: "Présentez votre demande d’adhésion et vos motivations aux responsables de SP-ONG.", note: "Cette demande ne vaut pas inscription automatique. Les conditions d’adhésion vous seront précisées lors de l’échange." },
  volunteer: { eyebrow: "Devenir bénévole", title: "Partager son temps,", accent: "mettre en mouvement.", description: "Parlez-nous de vos compétences, de vos envies et de vos disponibilités.", note: "Les missions et leur encadrement seront définis avec l’organisation avant tout engagement." },
  partner: { eyebrow: "Devenir partenaire", title: "Relier nos forces,", accent: "élargir les possibles.", description: "Institutions, organisations et entreprises peuvent proposer une collaboration à SP-ONG.", note: "Tout partenariat sera étudié puis construit d’un commun accord." },
  donation: { eyebrow: "Faire un don", title: "S’informer avant", accent: "de contribuer.", description: "Demandez les modalités officielles de contribution directement à SP-ONG.", note: "Aucun paiement en ligne n’est proposé et aucune coordonnée bancaire n’est publiée dans cette version. Ce formulaire sert uniquement à demander des informations." },
};

export function FormPage({ kind }: { kind: FormKind }) {
  const intro = intros[kind];
  return (
    <main>
      <section className="bg-sage py-16 md:py-24"><div className="container-site grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start"><Reveal><p className="eyebrow text-primary">{intro.eyebrow}</p><h1 className="mt-7 font-display text-[clamp(3.8rem,6vw,6.5rem)] leading-[0.94] tracking-tight text-forest">{intro.title}<br /><em className="text-primary">{intro.accent}</em></h1><p className="mt-7 max-w-lg text-lg leading-8 text-muted-foreground">{intro.description}</p><p className="mt-6 max-w-lg border-l-2 border-terra pl-4 text-sm leading-7 text-muted-foreground">{intro.note}</p><div className="mt-10 space-y-4 text-sm text-forest"><a href={`tel:${site.phoneHref}`} className="flex items-center gap-3 font-semibold hover:text-primary"><Phone className="size-4 text-primary" aria-hidden="true" />{site.phone}</a><a href={`mailto:${site.email}`} className="flex items-center gap-3 break-all font-semibold hover:text-primary"><Mail className="size-4 shrink-0 text-primary" aria-hidden="true" />{site.email}</a><a href={`mailto:${site.secretariatEmail}`} className="flex items-center gap-3 break-all font-semibold hover:text-primary"><Mail className="size-4 shrink-0 text-primary" aria-hidden="true" />{site.secretariatEmail}</a><a href={site.facebook} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 font-semibold hover:text-primary"><Facebook className="size-4 text-primary" aria-hidden="true" />Suivre SP-ONG sur Facebook</a><p className="flex items-center gap-3"><MapPin className="size-4 text-primary" aria-hidden="true" />{site.location}</p></div></Reveal><Reveal delay={0.1}><EngagementForm kind={kind} /></Reveal></div></section>
    </main>
  );
}
