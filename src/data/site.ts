export const site = {
  name: "ONG Secours Populaire – SP-ONG",
  shortName: "SP-ONG",
  signature: "Solidarité & Développement",
  slogan: "Agir ensemble, changer des vies.",
  location: "Bohicon, Bénin",
  phone: "+229 01 51 21 85 73",
  phoneHref: "+2290151218573",
  email: "ongsecourpopulaire@gmail.com",
  secretariatEmail: "secretariatspong@gmail.com",
  facebook: "https://www.facebook.com/profile.php?id=61587434249919",
  domain: "https://sp-ongbenin.com",
  youtube: "https://www.youtube.com/@ONGSecoursPopulaireSP-ONG",
} as const;

export const payments = [
  { name: "MTN MoMo Pay", short: "MTN", sim: "MTN", ussd: "*880*41*147647*{m}#", recipient: "SECOURS POPULAIRE" },
  { name: "Moov Money", short: "Moov", sim: "Moov", ussd: "*855*4*1*357339*{m}#", recipient: "ONG SECOURS POPULAIRE" },
] as const;

export type StaticPath =
  | "/"
  | "/a-propos"
  | "/notre-histoire"
  | "/vision-mission-valeurs"
  | "/gouvernance"
  | "/notre-equipe"
  | "/membres-benevoles"
  | "/domaines-intervention"
  | "/projets"
  | "/realisations"
  | "/campagnes"
  | "/evenements"
  | "/galerie"
  | "/publications"
  | "/actualites"
  | "/nous-rejoindre"
  | "/devenir-benevole"
  | "/adhesion"
  | "/partenariats"
  | "/faire-un-don"
  | "/contact"
  | "/mentions-legales"
  | "/politique-confidentialite"
  | "/cookies"
  | "/accessibilite"
  | "/plan-du-site";

export const mainNavigation: ReadonlyArray<{ label: string; to: StaticPath }> = [
  { label: "À propos", to: "/a-propos" },
  { label: "Nos domaines", to: "/domaines-intervention" },
  { label: "Nos initiatives", to: "/projets" },
  { label: "Actualités", to: "/actualites" },
  { label: "Faire un don", to: "/faire-un-don" },
  { label: "Contact", to: "/contact" },
];

export const institutionalNavigation: ReadonlyArray<{ label: string; to: StaticPath }> = [
  { label: "Notre histoire", to: "/notre-histoire" },
  { label: "Vision, mission & valeurs", to: "/vision-mission-valeurs" },
  { label: "Gouvernance", to: "/gouvernance" },
  { label: "Notre équipe", to: "/notre-equipe" },
  { label: "Membres & bénévoles", to: "/membres-benevoles" },
  { label: "Plan du site", to: "/plan-du-site" },
];
