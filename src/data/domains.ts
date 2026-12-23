import { BookOpen, HeartPulse, HandHeart, Sprout, TrendingUp, UsersRound } from "lucide-react";

export const domains = [
  {
    slug: "education-enfance",
    number: "01",
    title: "Éducation & protection de l’enfance",
    shortTitle: "Éducation & enfance",
    description: "Soutenir l’accès aux apprentissages et porter une attention particulière aux enfants en situation de précarité.",
    detail: "Ce domaine propose de rapprocher la solidarité des besoins éducatifs exprimés par les communautés. La journée de dotation de kits scolaires réalisée à l’EPP Mougnon Centre constitue l’initiative documentée associée à cet axe.",
    actions: ["Soutien aux apprentissages", "Attention aux situations de précarité", "Liens avec les acteurs éducatifs locaux"],
    icon: BookOpen,
    tone: "sun",
  },
  {
    slug: "sante-bien-etre",
    number: "02",
    title: "Santé & bien-être",
    shortTitle: "Santé & bien-être",
    description: "Encourager une approche attentive au bien-être des personnes et à la prévention, au plus près des communautés.",
    detail: "Le bien-être commence par l’écoute et la prévention. Cet axe encourage la sensibilisation au plus près des communautés et la coopération avec les acteurs locaux de santé.",
    actions: ["Prévention et sensibilisation", "Écoute des besoins locaux", "Collaborations locales"],
    icon: HeartPulse,
    tone: "terra",
  },
  {
    slug: "solidarite-sociale",
    number: "03",
    title: "Solidarité & assistance sociale",
    shortTitle: "Solidarité & assistance",
    description: "Faire de la solidarité un geste concret, respectueux et attentif aux réalités vécues par chaque personne.",
    detail: "La solidarité est au cœur du nom et de la signature de SP-ONG. Elle se traduit par des actions de proximité, menées avec écoute et dans le respect de la dignité de chacun.",
    actions: ["Actions de proximité", "Écoute et dignité", "Réponses adaptées aux besoins identifiés"],
    icon: HandHeart,
    tone: "green",
  },
  {
    slug: "developpement-communautaire",
    number: "04",
    title: "Développement communautaire",
    shortTitle: "Développement communautaire",
    description: "Construire avec les communautés des initiatives qui donnent une place réelle à la participation locale.",
    detail: "Le thème de notre premier congrès place le développement communautaire au centre de la réflexion. Cet axe favorise la participation locale et les initiatives collectives.",
    actions: ["Participation locale", "Initiatives collectives", "Développement ancré dans les territoires"],
    icon: Sprout,
    tone: "sky",
  },
  {
    slug: "autonomisation",
    number: "05",
    title: "Autonomisation & développement économique",
    shortTitle: "Autonomisation",
    description: "Explorer les moyens de renforcer l’autonomie et la capacité d’agir des personnes et des groupes accompagnés.",
    detail: "Cette proposition éditoriale devra être reliée à des programmes précis avant publication définitive. Elle décrit une intention de travail et ne constitue pas l’annonce d’un dispositif économique déjà opérationnel.",
    actions: ["Capacité d’agir", "Autonomie des personnes", "Projets économiques à documenter"],
    icon: TrendingUp,
    tone: "sun",
  },
  {
    slug: "leadership-formation",
    number: "06",
    title: "Leadership & renforcement des capacités",
    shortTitle: "Leadership & formation",
    description: "Faire grandir les compétences, la responsabilité collective et le leadership associatif.",
    detail: "Le premier congrès et la formation des membres actifs, réalisés le 30 mai 2026 à Bohicon, documentent l’attention portée à ce domaine. Son thème associe leadership associatif, solidarité et développement communautaire.",
    actions: ["Formation des membres", "Leadership associatif", "Partage d’expériences"],
    icon: UsersRound,
    tone: "green",
  },
] as const;

export type Domain = (typeof domains)[number];

export function getDomain(slug: string) {
  return domains.find((domain) => domain.slug === slug);
}
