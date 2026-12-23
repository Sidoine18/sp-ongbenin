import { site } from "@/data/site";

const overrides: Record<string, [string, string]> = {
  "/": ["SP-ONG Bénin : ONG de solidarité à Bohicon", "ONG Secours Populaire (SP-ONG) à Bohicon : solidarité, éducation et développement communautaire au Bénin. Découvrez nos actions et engagez-vous."],
  "/a-propos": ["À propos de SP-ONG, ONG à Bohicon", "Qui est SP-ONG ? Une organisation béninoise basée à Bohicon, engagée pour la solidarité et le développement."],
  "/notre-histoire": ["Notre histoire", "Les temps forts de SP-ONG : congrès, kits scolaires à Mougnon et Noël solidaire en 2026."],
  "/vision-mission-valeurs": ["Vision, mission et valeurs", "La vision, la mission et les cinq valeurs qui guident l’action de SP-ONG au Bénin."],
  "/gouvernance": ["Gouvernance et Conseil d’administration", "Le Conseil d’administration de SP-ONG et les responsabilités de ses membres."],
  "/notre-equipe": ["Notre équipe", "Rencontrez le président, les conseillers et le secrétaire administratif de SP-ONG."],
  "/membres-benevoles": ["Membres et bénévoles", "Comment devenir membre ou bénévole de SP-ONG et contribuer selon vos disponibilités."],
  "/domaines-intervention": ["Domaines d’intervention", "Éducation, santé, solidarité, développement, autonomisation et leadership : les six axes de SP-ONG."],
  "/projets": ["Projets et initiatives", "Les initiatives de SP-ONG en 2026 pour la formation, l’éducation et la solidarité."],
  "/realisations": ["Réalisations au Bénin", "Congrès, dotation de kits scolaires à Djidja et Noël avec La Providence IKM."],
  "/campagnes": ["Campagnes solidaires", "Participez aux campagnes de mobilisation de SP-ONG ou proposez un relais."],
  "/evenements": ["Événements", "Les événements organisés par SP-ONG : dates, lieux et récits."],
  "/actualites": ["Actualités", "Les nouvelles de SP-ONG et de ses actions solidaires au Bénin."],
  "/galerie": ["Galerie photos", "Photos et vidéo des actions de SP-ONG à Mougnon et à La Providence IKM, et supports officiels."],
  "/publications": ["Publications et documents", "Demandez les informations et documents institutionnels de SP-ONG."],
  "/nous-rejoindre": ["Nous rejoindre", "Adhésion, bénévolat, partenariat : choisissez comment soutenir SP-ONG."],
  "/devenir-benevole": ["Devenir bénévole au Bénin", "Proposez votre temps et vos compétences à SP-ONG, à Bohicon."],
  "/adhesion": ["Adhérer à SP-ONG", "Envoyez votre demande d’adhésion à l’ONG Secours Populaire."],
  "/partenariats": ["Devenir partenaire", "Institutions et entreprises : proposez une collaboration à SP-ONG."],
  "/faire-un-don": ["Faire un don par Mobile Money", "Soutenez SP-ONG par Mobile Money (MTN MoMo, Moov Money) : un don simple pour financer des actions solidaires au Bénin."],
  "/contact": ["Contact à Bohicon", "Contactez SP-ONG par formulaire, téléphone ou e-mail."],
  "/mentions-legales": ["Mentions légales", "Éditeur, hébergeur et conditions d’utilisation du site de SP-ONG."],
  "/politique-confidentialite": ["Politique de confidentialité", "Comment SP-ONG traite les informations envoyées par ses formulaires."],
  "/cookies": ["Politique des cookies", "L’usage des cookies et traceurs sur le site de SP-ONG."],
  "/accessibilite": ["Accessibilité", "Les dispositions d’accessibilité du site de SP-ONG."],
  "/plan-du-site": ["Plan du site", "Toutes les pages du site de SP-ONG."],
};

export function pageHead(title: string, description: string, path: string) {
  const [t, d] = overrides[path] ?? [title, description];
  const fullTitle = path === "/" ? t : `${t} | SP-ONG`;
  const url = `${site.domain}${path === "/" ? "" : path}`;
  const image = `${site.domain}/images/equipe-sp-ong-benin.jpg`;

  return {
    meta: [
      { title: fullTitle },
      { name: "description", content: d },
      { property: "og:title", content: fullTitle },
      { property: "og:description", content: d },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { property: "og:image", content: image },
      { property: "og:locale", content: "fr_FR" },
      { property: "og:site_name", content: site.shortName },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: image },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
