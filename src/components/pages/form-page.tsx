import { Facebook, Mail, Youtube, MapPin, Phone } from "lucide-react";
import { EngagementForm } from "@/components/forms/engagement-form";
import type { FormKind } from "@/lib/forms";
import { site } from "@/data/site";
import { Reveal } from "@/components/common/reveal";

const intros: Record<FormKind, { eyebrow: string; title: string; accent: string; description: string; note: string }> = {
  contact: { eyebrow: "Contact", title: "Commençons par", accent: "une conversation.", description: "Une question, une proposition ou un besoin d’information ? Écrivez à SP-ONG.", note: "Nous vous répondrons via les coordonnées que vous laissez dans votre message." },
  member: { eyebrow: "Adhésion", title: "Devenez membre", accent: "de SP-ONG.", description: "Rejoignez le collectif, participez à la vie de l’organisation et contribuez à ses actions.", note: "Votre demande est étudiée par le secrétariat, qui vous recontacte pour présenter les conditions d’adhésion." },
  volunteer: { eyebrow: "Bénévolat", title: "Offrez votre temps,", accent: "vos compétences.", description: "Choisissez le domaine où vous souhaitez agir et indiquez vos disponibilités.", note: "Une mission vous est proposée après un premier échange, selon vos disponibilités et les besoins des actions en cours." },
  partner: { eyebrow: "Partenariat", title: "Construisons une", accent: "collaboration utile.", description: "Institutions, entreprises, associations et établissements : proposez un projet commun à SP-ONG.", note: "Chaque proposition est étudiée par la gouvernance, qui vous répond avec les prochaines étapes." },
  donation: { eyebrow: "Faire un don", title: "S’informer avant", accent: "de contribuer.", description: "Demandez les modalités officielles de contribution directement à SP-ONG.", note: "Aucun paiement en ligne n’est proposé et aucune coordonnée bancaire n’est publiée dans cette version. Ce formulaire sert uniquement à demander des informations." },
};

const journeys: Partial<Record<FormKind, { steps: [string, string][]; who: string; list: string[] }>> = {
  member: { who: "Ce que l’adhésion implique", list: ["Partager les valeurs de solidarité et de développement", "Participer aux rencontres selon vos disponibilités", "Représenter l’organisation avec sérieux"], steps: [["Envoyez votre demande", "Renseignez vos coordonnées, votre ville, votre profession et vos motivations."], ["Échangez avec le secrétariat", "Un responsable vous contacte pour présenter la vie associative et les conditions d’adhésion."], ["Rejoignez le collectif", "Une fois les modalités acceptées de part et d’autre, vous prenez part aux activités."]] },
  volunteer: { who: "Où vous pouvez agir", list: ["Éducation et accompagnement des enfants", "Organisation d’événements et logistique", "Communication, photo, vidéo et réseaux sociaux", "Santé, prévention et sensibilisation"], steps: [["Indiquez votre domaine", "Choisissez où vous souhaitez agir et vos disponibilités."], ["Parlez de vos compétences", "Le secrétariat vous contacte pour comprendre ce que vous pouvez apporter."], ["Rejoignez une action", "Vous êtes mis en relation avec l’équipe qui prépare la prochaine activité."]] },
  partner: { who: "Qui peut proposer un partenariat", list: ["Institutions publiques et collectivités", "Entreprises et fondations", "Associations et ONG", "Établissements scolaires, médias et acteurs de santé"], steps: [["Présentez votre organisation", "Indiquez votre structure, votre secteur et le type de collaboration envisagé."], ["Votre proposition est étudiée", "La gouvernance de SP-ONG examine l’intérêt commun et la faisabilité."], ["Définissons un cadre", "Objectifs, calendrier et rôles de chacun sont précisés avant toute action."]] },
};

export function FormPage({ kind }: { kind: FormKind }) {
  const intro = intros[kind];
  const journey = journeys[kind];
  return (
    <main>
      <section className="bg-sage py-16 md:py-24"><div className="container-site grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start"><Reveal><p className="eyebrow text-primary">{intro.eyebrow}</p><h1 className="mt-7 font-display text-[clamp(3.8rem,6vw,6.5rem)] leading-[0.94] tracking-tight text-forest">{intro.title}<br /><em className="text-primary">{intro.accent}</em></h1><p className="mt-7 max-w-lg text-lg leading-8 text-muted-foreground">{intro.description}</p><p className="mt-6 max-w-lg border-l-2 border-terra pl-4 text-sm leading-7 text-muted-foreground">{intro.note}</p><div className="mt-10 space-y-4 text-sm text-forest"><a href={`tel:${site.phoneHref}`} className="flex items-center gap-3 font-semibold hover:text-primary"><Phone className="size-4 text-primary" aria-hidden="true" />{site.phone}</a><a href={`mailto:${site.email}`} className="flex items-center gap-3 break-all font-semibold hover:text-primary"><Mail className="size-4 shrink-0 text-primary" aria-hidden="true" />{site.email}</a><a href={`mailto:${site.secretariatEmail}`} className="flex items-center gap-3 break-all font-semibold hover:text-primary"><Mail className="size-4 shrink-0 text-primary" aria-hidden="true" />{site.secretariatEmail}</a><a href={site.facebook} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 font-semibold hover:text-primary"><Facebook className="size-4 text-primary" aria-hidden="true" />Suivre SP-ONG sur Facebook</a><a href={site.youtube} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 font-semibold hover:text-primary"><Youtube className="size-4 text-primary" aria-hidden="true" />Notre chaîne YouTube</a><p className="flex items-center gap-3"><MapPin className="size-4 text-primary" aria-hidden="true" />{site.location}</p></div></Reveal><Reveal delay={0.1}><EngagementForm kind={kind} /></Reveal></div></section>
      {journey && (
        <section className="bg-background py-16 md:py-24"><div className="container-site grid gap-14 lg:grid-cols-[1.3fr_0.7fr]">
          <div><h2 className="font-display text-4xl text-forest">Votre parcours en trois étapes</h2><ol className="mt-8 space-y-6">{journey.steps.map(([t, d], i) => <li key={t} className="flex gap-5"><span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-sun font-bold text-forest">{i + 1}</span><div><h3 className="font-display text-2xl text-forest">{t}</h3><p className="mt-1 leading-7 text-muted-foreground">{d}</p></div></li>)}</ol></div>
          <div className="rounded-[2rem] bg-paper p-8"><h2 className="font-display text-3xl text-forest">{journey.who}</h2><ul className="mt-5 space-y-3 text-sm leading-6 text-muted-foreground">{journey.list.map((x) => <li key={x} className="border-l-2 border-terra pl-4">{x}</li>)}</ul></div>
        </div></section>
      )}
    </main>
  );
}
