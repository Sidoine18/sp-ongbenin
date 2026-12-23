import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { domains } from "@/data/domains";
import { events } from "@/data/events";
import type { StaticPath } from "@/data/site";

const groups: ReadonlyArray<{
  title: string;
  links: ReadonlyArray<{ label: string; to: StaticPath }>;
}> = [
  {
    title: "L’organisation",
    links: [
      { label: "Accueil", to: "/" },
      { label: "À propos", to: "/a-propos" },
      { label: "Notre histoire", to: "/notre-histoire" },
      { label: "Vision, mission et valeurs", to: "/vision-mission-valeurs" },
      { label: "Gouvernance", to: "/gouvernance" },
      { label: "Notre équipe", to: "/notre-equipe" },
      { label: "Membres et bénévoles", to: "/membres-benevoles" },
    ],
  },
  {
    title: "L’action de SP-ONG",
    links: [
      { label: "Nos domaines d’intervention", to: "/domaines-intervention" },
      { label: "Nos projets", to: "/projets" },
      { label: "Nos réalisations", to: "/realisations" },
      { label: "Nos campagnes", to: "/campagnes" },
      { label: "Nos événements", to: "/evenements" },
      { label: "Galerie", to: "/galerie" },
      { label: "Rapports et publications", to: "/publications" },
      { label: "Actualités", to: "/actualites" },
    ],
  },
  {
    title: "S’engager et échanger",
    links: [
      { label: "Nous rejoindre", to: "/nous-rejoindre" },
      { label: "Devenir bénévole", to: "/devenir-benevole" },
      { label: "Devenir membre", to: "/adhesion" },
      { label: "Devenir partenaire", to: "/partenariats" },
      { label: "Faire un don", to: "/faire-un-don" },
      { label: "Contact", to: "/contact" },
    ],
  },
  {
    title: "Informations pratiques",
    links: [
      { label: "Mentions légales", to: "/mentions-legales" },
      { label: "Confidentialité", to: "/politique-confidentialite" },
      { label: "Cookies", to: "/cookies" },
      { label: "Accessibilité", to: "/accessibilite" },
      { label: "Plan du site", to: "/plan-du-site" },
    ],
  },
];

export function SitemapPage() {
  return (
    <main>
      <section className="bg-sage py-20 md:py-28">
        <div className="container-site">
          <p className="eyebrow text-primary">Toutes les pages</p>
          <h1 className="mt-7 font-display text-6xl text-forest md:text-8xl">
            Le plan
            <br />
            <em>du site.</em>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-muted-foreground">
            Découvrez l’organisation, parcourez ses activités ou trouvez votre façon de vous
            engager.
          </p>
        </div>
      </section>
      <section className="bg-background py-20">
        <div className="container-site grid gap-12 md:grid-cols-2 lg:grid-cols-3">
          {groups.map((group) => (
            <section key={group.title}>
              <h2 className="font-display text-3xl text-forest">{group.title}</h2>
              <ul className="mt-6 space-y-1">
                {group.links.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="flex min-h-11 items-center justify-between gap-4 border-b border-border py-3 text-sm text-forest hover:text-primary"
                    >
                      {link.label}
                      <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
          <section>
            <h2 className="font-display text-3xl text-forest">Les six domaines</h2>
            <ul className="mt-6">
              {domains.map((domain) => (
                <li key={domain.slug}>
                  <Link
                    to="/domaines/$domaine"
                    params={{ domaine: domain.slug }}
                    className="block border-b border-border py-3 text-sm leading-6 text-forest hover:text-primary"
                  >
                    {domain.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="font-display text-3xl text-forest">Les activités réalisées</h2>
            <ul className="mt-6">
              {events.map((event) => (
                <li key={event.slug}>
                  <Link
                    to="/actualites/$slug"
                    params={{ slug: event.slug }}
                    className="block border-b border-border py-3 text-sm leading-6 text-forest hover:text-primary"
                  >
                    {event.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </section>
    </main>
  );
}
