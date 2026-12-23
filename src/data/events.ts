const congressImage = { url: "/images/premier-congres-sp-ong-2026.jpg" };
const schoolImage = { url: "/images/affiche-kits-scolaires-sp-ong-2026.jpg" };
const christmasImage = { url: "/images/affiche-noel-la-providence-2026.jpg" };
const teamImage = { url: "/images/equipe-sp-ong-benin.jpg" };
import { realizationPhotos } from "./realization-photos";
const mougnonPhoto = { url: "/images/dotation-kits-scolaires-mougnon.jpg" };
const christmasPhoto = { url: "/images/noel-solidaire-la-providence-ikm.jpg" };

export type EventItem = {
  slug: string;
  title: string;
  shortTitle: string;
  date: string;
  isoDate: string;
  time: string;
  place: string;
  image: string;
  alt: string;
  category: string;
  description: string;
  status: "completed";
  report: string;
  video?: { id: string; title: string };
};

export const events: EventItem[] = [
  {
    slug: "premier-congres-formation-membres",
    title: "Premier congrès & formation des membres actifs",
    shortTitle: "Premier congrès",
    date: "30 mai 2026",
    isoDate: "2026-05-30",
    time: "08 h 00 GMT",
    place: "Hôtel des Princes, Bohicon",
    image: congressImage.url,
    alt: "Invitation officielle au premier congrès de SP-ONG du 30 mai 2026",
    category: "Vie associative",
    description: "Le premier congrès et la formation des membres actifs ont eu lieu autour du thème « Leadership associatif, solidarité et développement communautaire ».",
    status: "completed",
    report: "Le 30 mai 2026, SP-ONG a tenu son premier congrès et une formation des membres actifs à l’Hôtel des Princes, à Bohicon. Cette rencontre a porté sur le leadership associatif, la solidarité et le développement communautaire.",
  },
  {
    slug: "journee-dotation-kits-scolaires",
    title: "Journée de dotation de kits scolaires",
    shortTitle: "Kits scolaires",
    date: "29 août 2026",
    isoDate: "2026-08-29",
    time: "08 h 00",
    place: "EPP Mougnon Centre, Djidja",
    image: mougnonPhoto.url,
    alt: "Les enfants présentant leurs kits scolaires lors de la dotation à Mougnon",
    category: "Éducation",
    description: "SP-ONG a organisé une journée de dotation de kits scolaires en faveur d’enfants en situation d’extrême précarité dans l’arrondissement de Mougnon.",
    status: "completed",
    report: "Le 29 août 2026, SP-ONG a réalisé une dotation de kits scolaires à l’EPP Mougnon Centre, dans l’arrondissement de Mougnon, commune de Djidja. Cette action était destinée aux enfants en situation d’extrême précarité.",
  },
  {
    slug: "activite-noel-la-providence-ikm",
    title: "Activité de Noël avec La Providence IKM",
    shortTitle: "Noël solidaire",
    date: "18 décembre 2026",
    isoDate: "2026-12-18",
    time: "08 h 00",
    place: "La Providence IKM",
    image: christmasPhoto.url,
    alt: "Les enfants et les membres de SP-ONG réunis à La Providence IKM",
    category: "Solidarité",
    description: "SP-ONG a réalisé une activité de Noël avec les enfants de La Providence IKM le 18 décembre 2026.",
    status: "completed",
    report: "Le 18 décembre 2026, SP-ONG a organisé une activité de Noël avec les enfants de La Providence IKM. Cette rencontre solidaire fait partie des activités réalisées par l’organisation en 2026.",
    video: { id: "qZi7UpXOvwY", title: "SP-ONG célèbre Noël avec les élèves de La Providence IKM" },
  },
];

export const galleryItems = [
  ...realizationPhotos,
  {
    src: teamImage.url,
    alt: "Cinq membres de SP-ONG réunis en tenue associative",
    title: "Membres de SP-ONG",
    date: "2026",
    category: "Équipe",
  },
  ...events.map((event) => ({
    src: event.slug === "journee-dotation-kits-scolaires" ? schoolImage.url : event.slug === "activite-noel-la-providence-ikm" ? christmasImage.url : congressImage.url,
    alt: `Support officiel : ${event.title}`,
    title: event.shortTitle,
    date: event.date,
    category: "Supports officiels",
  })),
];

export function getEvent(slug: string) {
  return events.find((event) => event.slug === slug);
}
