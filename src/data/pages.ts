import { site, type StaticPath } from "./site";

export type ContentBlock = {
  title: string;
  text: string;
  points?: readonly string[];
};

export type ContentPageData = {
  eyebrow: string;
  title: string;
  accent: string;
  description: string;
  note?: string;
  image?: "team";
  showEvents?: boolean;
  showBoard?: boolean;
  variant?: "paper" | "sage" | "forest";
  blocks: readonly ContentBlock[];
  related: readonly { label: string; to: StaticPath }[];
};

export const contentPages = {
  "a-propos": {
    eyebrow: "Qui sommes-nous ?",
    title: "La solidarité",
    accent: "prend visage humain.",
    description: "SP-ONG est une organisation béninoise basée à Bohicon, portée par une volonté d’agir ensemble pour la solidarité et le développement.",
    image: "team",
    variant: "paper",
    blocks: [
      { title: "Une organisation ancrée au Bénin", text: "L’ONG Secours Populaire – SP-ONG se présente sous la signature « Solidarité & Développement ». Son identité visuelle réunit les silhouettes humaines, le soleil, les feuilles, l’eau et les terres cultivées : un langage qui place l’humain et le vivant au centre.", points: ["Ancrage à Bohicon", "Engagement collectif", "Attention aux communautés"] },
      { title: "Une action qui se construit avec clarté", text: "Le site présente les activités réalisées par SP-ONG et les orientations de son engagement. Il permet de découvrir la vie associative, les actions éducatives et les rencontres solidaires de l’organisation." },
    ],
    related: [{ label: "Découvrir notre gouvernance", to: "/gouvernance" }, { label: "Voir nos domaines", to: "/domaines-intervention" }],
  },
  "notre-histoire": {
    eyebrow: "Notre histoire",
    title: "Écrire une histoire",
    accent: "avec celles et ceux qui la font.",
    description: "SP-ONG grandit avec les femmes et les hommes qui s’engagent à Bohicon pour la solidarité et le développement.",
    variant: "sage",
    blocks: [
      { title: "2026, une année d’action", text: "SP-ONG a réuni ses membres pour son premier congrès le 30 mai, remis des kits scolaires à Mougnon le 29 août et partagé Noël avec les enfants de La Providence IKM le 18 décembre." },
      { title: "La suite s’écrit ensemble", text: "Chaque rencontre et chaque action enrichissent la mémoire de l’organisation. Membres, bénévoles et partenaires y ont toute leur place.", points: ["Se former", "Agir sur le terrain", "Partager"] },
    ],
    related: [{ label: "Voir les événements documentés", to: "/evenements" }, { label: "Contacter SP-ONG", to: "/contact" }],
  },
  "vision-mission-valeurs": {
    eyebrow: "Notre boussole",
    title: "Une vision à partager.",
    accent: "Des valeurs à faire vivre.",
    description: "La signature et le slogan de SP-ONG dessinent une boussole simple : unir les énergies, agir avec dignité et contribuer au développement.",
    variant: "forest",
    blocks: [
      { title: "Notre vision", text: "Contribuer à des communautés où chacun peut trouver sa place, développer ses capacités et prendre part à un avenir plus solidaire." },
      { title: "Notre mission", text: "Mobiliser les membres, les bénévoles et les partenaires autour d’initiatives humaines, éducatives et communautaires adaptées aux besoins identifiés." },
      { title: "Nos valeurs", text: "Cinq repères guident notre action.", points: ["Solidarité : partir des réalités humaines", "Engagement : transformer l’intention en action", "Dignité : respecter chaque personne", "Coopération : construire avec les communautés", "Transparence : documenter ce qui est annoncé et réalisé"] },
    ],
    related: [{ label: "Explorer nos domaines", to: "/domaines-intervention" }, { label: "Nous rejoindre", to: "/nous-rejoindre" }],
  },
  gouvernance: {
    eyebrow: "Notre gouvernance",
    title: "Des responsabilités",
    accent: "clairement identifiées.",
    description: "La gouvernance donne un cadre à l’action associative et permet de comprendre qui porte les décisions.",
    showBoard: true,
    variant: "paper",
    blocks: [
      { title: "Présidence du Conseil d’Administration", text: "AGBLOMENOU Bidossessi Brice est Président du Conseil d’administration. Il siège aux côtés de YOMBO Romuald, 1er conseiller, de GLAHOU Fernandez, Conseiller administratif, et de GOUNOU CARLOS, Secrétaire administratif." },
      { title: "Une gouvernance responsable", text: "Le Conseil d’administration oriente l’action de l’organisation et veille à sa cohérence avec ses engagements. Pour toute question institutionnelle, contactez le secrétariat." },
    ],
    related: [{ label: "Découvrir l’équipe", to: "/notre-equipe" }, { label: "Consulter les publications", to: "/publications" }],
  },
  "notre-equipe": {
    eyebrow: "Notre équipe",
    title: "Des femmes et des hommes",
    accent: "unis par l’engagement.",
    description: "Découvrez les membres du conseil d’administration de SP-ONG et les responsabilités qu’ils portent au service de l’organisation.",
    showBoard: true,
    variant: "sage",
    blocks: [
      { title: "Un conseil au service du collectif", text: "La présidence, le conseil et le secrétariat administratif réunissent des responsabilités complémentaires au sein de SP-ONG. Découvrez ci-dessus les quatre membres du conseil d’administration." },
      { title: "Une équipe ouverte aux énergies", text: "Les personnes souhaitant s’informer sur l’adhésion ou le bénévolat peuvent contacter SP-ONG et préciser leurs disponibilités, leurs compétences et leurs motivations." },
    ],
    related: [{ label: "Devenir bénévole", to: "/devenir-benevole" }, { label: "Devenir membre", to: "/adhesion" }],
  },
  "membres-benevoles": {
    eyebrow: "La force du collectif",
    title: "Chacun a une place",
    accent: "dans une chaîne solidaire.",
    description: "Membres et bénévoles participent à la vie de l’organisation selon des modalités à définir avec ses responsables.",
    variant: "forest",
    blocks: [
      { title: "S’engager selon ses possibilités", text: "Disponibilité ponctuelle, compétences professionnelles, envie de contribuer à la vie associative : le premier échange permet de comprendre ce que vous souhaitez apporter et ce que SP-ONG peut proposer." },
      { title: "Un engagement expliqué", text: "Les responsables vous présentent les conditions d’adhésion et les missions de bénévolat lors d’un premier échange. Le formulaire est une demande de contact, pas une inscription automatique.", points: ["Un échange préalable", "Des missions expliquées", "Le respect des disponibilités de chacun"] },
    ],
    related: [{ label: "Faire une demande d’adhésion", to: "/adhesion" }, { label: "Proposer son aide", to: "/devenir-benevole" }],
  },
  projets: {
    eyebrow: "Projets & initiatives",
    title: "Des initiatives",
    accent: "au service des communautés.",
    description: "En 2026, SP-ONG a réalisé trois activités : son premier congrès et une formation, une dotation de kits scolaires et une activité de Noël avec La Providence IKM.",
    showEvents: true,
    variant: "paper",
    blocks: [
      { title: "Trois temps forts en 2026", text: "Le congrès du 30 mai, la dotation du 29 août et l’activité de Noël du 18 décembre ont rassemblé membres et bénéficiaires autour de la formation, de l’éducation et du partage." },
    ],
    related: [{ label: "Voir nos réalisations", to: "/realisations" }, { label: "Proposer une collaboration", to: "/partenariats" }],
  },
  realisations: {
    eyebrow: "Nos réalisations",
    title: "Montrer ce qui a été fait.",
    accent: "Prouver ce qui a changé.",
    description: "Trois actions réalisées en 2026 illustrent l’engagement de SP-ONG pour la formation, l’éducation et la solidarité.",
    showEvents: true,
    variant: "sage",
    blocks: [
      { title: "Une exigence de transparence", text: "Chaque récit précise la date, le lieu et l’objet de l’action menée par SP-ONG." },
      { title: "Apprendre de chaque action", text: "Chaque activité nourrit la préparation des suivantes.", points: ["Écouter le besoin", "Organiser la réponse", "Agir avec les communautés", "Partager les enseignements"] },
    ],
    related: [{ label: "Consulter nos projets", to: "/projets" }, { label: "Transmettre une question", to: "/contact" }],
  },
  campagnes: {
    eyebrow: "Nos campagnes",
    title: "Donner de la visibilité",
    accent: "aux causes qui rassemblent.",
    description: "Les campagnes permettent de mobiliser autour d’un objectif et d’une période donnés.",
    variant: "forest",
    blocks: [
      { title: "Mobiliser autour d’une cause", text: "Une campagne rassemble des énergies autour d’un objectif, d’une période et d’un public précis. Nos visuels sont consultables dans la galerie." },
      { title: "Participer ou proposer un relais", text: "Une organisation, une entreprise ou un média peut écrire à SP-ONG pour demander des informations ou proposer une collaboration documentée." },
    ],
    related: [{ label: "Voir les supports officiels", to: "/galerie" }, { label: "Devenir partenaire", to: "/partenariats" }],
  },
  publications: {
    eyebrow: "Rapports & publications",
    title: "Des ressources",
    accent: "pour comprendre et vérifier.",
    description: "Les informations institutionnelles de SP-ONG et la manière d’obtenir les documents de l’organisation.",
    variant: "paper",
    blocks: [
      { title: "Documents institutionnels", text: "Pour obtenir une information sur les activités, la gouvernance ou les textes de l’organisation, adressez une demande au secrétariat.", points: ["Activités", "Gouvernance", "Communiqués"] },
      { title: "Demander un document", text: "Précisez le document recherché et l’usage envisagé. Le secrétariat vous répondra par e-mail." },
    ],
    related: [{ label: "Découvrir la gouvernance", to: "/gouvernance" }, { label: "Contacter l’organisation", to: "/contact" }],
  },
  "mentions-legales": {
    eyebrow: "Informations légales",
    title: "Mentions",
    accent: "légales.",
    description: "Cette page identifie l’éditeur du site et les principales règles d’utilisation de ses contenus.",
    variant: "paper",
    blocks: [
      { title: "Éditeur du site", text: `ONG Secours Populaire – SP-ONG, Bohicon, Bénin. Contacts : ${site.email} et ${site.secretariatEmail} — ${site.phone}. Président du Conseil d’administration : AGBLOMENOU Bidossessi Brice.` },
      { title: "Contenus et propriété intellectuelle", text: "Le logo, les photographies et les supports officiels de SP-ONG sont utilisés pour présenter l’organisation. Toute réutilisation doit faire l’objet d’une autorisation préalable. Le site est réalisé par KONFORTECH BÉNIN." },
      { title: "Hébergement et exactitude", text: "Ce site est hébergé par Vercel Inc. Pour signaler une erreur ou demander une rectification, utilisez la page de contact." },
    ],
    related: [{ label: "Politique de confidentialité", to: "/politique-confidentialite" }, { label: "Nous contacter", to: "/contact" }],
  },
  "politique-confidentialite": {
    eyebrow: "Vos données",
    title: "Politique de",
    accent: "confidentialité.",
    description: "Cette politique explique quelles informations peuvent être transmises lorsque vous contactez SP-ONG et comment exercer vos demandes.",
    variant: "sage",
    blocks: [
      { title: "Informations transmises volontairement", text: "Les formulaires peuvent recueillir votre nom, vos coordonnées et le contenu de votre message. Ils demandent votre consentement avant l’envoi. Ne transmettez pas de données sensibles qui ne sont pas nécessaires à votre demande." },
      { title: "Acheminement des messages", text: "Les formulaires transmettent vos informations au service Formspree, qui les achemine à SP-ONG. Les conditions de ce service sont consultables sur son site officiel." },
      { title: "Vos demandes", text: `Pour demander l’accès, la rectification ou la suppression d’informations envoyées à SP-ONG, écrivez à ${site.email} ou à ${site.secretariatEmail} en précisant l’objet de votre demande.` },
    ],
    related: [{ label: "Politique relative aux cookies", to: "/cookies" }, { label: "Nous contacter", to: "/contact" }],
  },
  cookies: {
    eyebrow: "Navigation",
    title: "Politique relative",
    accent: "aux cookies.",
    description: "Cette page décrit l’usage des traceurs dans la présente version du site.",
    variant: "paper",
    blocks: [
      { title: "Situation actuelle", text: "Cette version n’intègre aucun outil de mesure d’audience, régies publicitaire ou bouton de réseau social déposant des traceurs de suivi. Aucun consentement publicitaire n’est demandé." },
      { title: "Évolution du site", text: "Si un service soumis à consentement est ajouté ultérieurement, cette politique et le mécanisme de choix devront être mis à jour avant son activation. Les préférences devront pouvoir être refusées aussi simplement qu’acceptées." },
      { title: "Votre navigateur", text: "Vous pouvez consulter et supprimer les cookies enregistrés par un site depuis les réglages de votre navigateur." },
    ],
    related: [{ label: "Lire la politique de confidentialité", to: "/politique-confidentialite" }, { label: "Consulter les mentions légales", to: "/mentions-legales" }],
  },
  accessibilite: {
    eyebrow: "Un site pour tous",
    title: "Accessibilité",
    accent: "et confort de lecture.",
    description: "SP-ONG souhaite proposer une consultation claire sur mobile, ordinateur et avec les technologies d’assistance.",
    variant: "sage",
    blocks: [
      { title: "Dispositions intégrées", text: "Le site utilise une structure sémantique, des libellés de formulaires, des textes alternatifs, des contrastes élevés, une navigation clavier et une réduction des animations lorsque cette préférence est activée." },
      { title: "Adapter votre consultation", text: "Vous pouvez agrandir le texte avec le zoom du navigateur, parcourir les liens au clavier et activer la réduction des animations dans les réglages de votre appareil." },
      { title: "Signaler une difficulté", text: "Si un contenu ou une action vous paraît inaccessible, contactez SP-ONG en précisant la page et la difficulté rencontrée afin qu’elle puisse être examinée." },
    ],
    related: [{ label: "Signaler une difficulté", to: "/contact" }, { label: "Consulter le plan du site", to: "/plan-du-site" }],
  },
} satisfies Record<string, ContentPageData>;

export type ContentPageKey = keyof typeof contentPages;
