import { Link } from "@tanstack/react-router";

export function NotFoundPage() {
  return (
    <main className="relative overflow-hidden bg-paper py-24 md:py-36">
      <div className="container-site">
        <p className="eyebrow text-primary">Erreur 404</p>
        <h1 className="mt-7 max-w-4xl font-display text-6xl leading-tight text-forest md:text-8xl">
          Cette page a<br />
          <em>quitté le chemin.</em>
        </h1>
        <p className="mt-8 max-w-xl text-lg leading-8 text-muted-foreground">
          L’adresse demandée ne correspond à aucune page. Retrouvez l’organisation, ses activités et
          les façons de nous rejoindre depuis l’accueil.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link
            to="/"
            className="rounded-full bg-primary px-7 py-4 text-sm font-bold text-primary-foreground"
          >
            Retour à l’accueil
          </Link>
          <Link
            to="/plan-du-site"
            className="rounded-full border border-border px-7 py-4 text-sm font-bold text-forest"
          >
            Consulter le plan du site
          </Link>
        </div>
      </div>
    </main>
  );
}
