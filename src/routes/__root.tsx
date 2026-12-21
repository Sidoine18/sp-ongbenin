import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Outlet, Link, createRootRouteWithContext, useRouter, useRouterState, HeadContent, Scripts, type ErrorComponentProps } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import appCss from "../styles.css?url";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { site } from "@/data/site";

function NotFoundComponent() {
  return (
    <main className="relative flex min-h-[75vh] items-center overflow-hidden bg-paper px-5 py-24">
      <div className="pointer-events-none absolute -right-20 top-10 size-80 rounded-full border-[60px] border-sun/35" aria-hidden="true" />
      <div className="container-site relative">
        <p className="eyebrow text-primary">Erreur 404</p>
        <h1 className="mt-7 max-w-3xl font-display text-6xl leading-[0.95] font-medium tracking-tight text-forest md:text-8xl">Cette page a<br /><em>quitté le chemin.</em></h1>
        <p className="mt-7 max-w-lg text-lg leading-8 text-muted-foreground">Le contenu recherché n’existe pas ou son adresse a changé. Revenez à l’accueil pour poursuivre votre visite.</p>
        <Link to="/" className="mt-9 inline-flex min-h-12 items-center rounded-full bg-primary px-7 text-sm font-bold text-primary-foreground">Retour à l’accueil</Link>
      </div>
    </main>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();

  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-background px-5 py-24">
      <div className="max-w-lg text-center">
        <p className="eyebrow justify-center text-primary">Une interruption</p>
        <h1 className="mt-6 font-display text-4xl text-forest">Cette page n’a pas pu s’afficher.</h1>
        <p className="mt-4 leading-7 text-muted-foreground">Vous pouvez réessayer ou revenir à la page d’accueil.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button onClick={() => { router.invalidate(); reset(); }} className="min-h-12 rounded-full bg-primary px-6 text-sm font-bold text-primary-foreground">Réessayer</button>
          <Link to="/" className="inline-flex min-h-12 items-center rounded-full border border-border px-6 text-sm font-bold">Retour à l’accueil</Link>
        </div>
      </div>
    </main>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: `${site.name} | ${site.signature}` },
      { name: "description", content: "Site institutionnel de l’ONG Secours Populaire – SP-ONG à Bohicon, Bénin. Solidarité, développement et engagement collectif." },
      { name: "author", content: site.name },
      { property: "og:title", content: site.name },
      { property: "og:description", content: "Agir ensemble, changer des vies. Découvrir SP-ONG à Bohicon, au Bénin." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "stylesheet", href: "/fonts/fonts.css" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "NGO", name: site.name, alternateName: site.shortName, slogan: site.slogan, url: site.domain, logo: `${site.domain}/images/logo-sp-ong-benin.jpg`, sameAs: [site.facebook], email: site.email, telephone: site.phone, address: { "@type": "PostalAddress", addressLocality: "Bohicon", addressCountry: "BJ" } }) }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return <html lang="fr"><head><HeadContent /></head><body>{children}<Scripts /></body></html>;
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, [pathname]);

  return (
    <QueryClientProvider client={queryClient}>
      <a href="#contenu" className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-full bg-sun px-5 py-3 text-sm font-bold text-forest focus:translate-y-0">Aller au contenu</a>
      <SiteHeader />
      <div id="contenu"><Outlet /></div>
      <SiteFooter />
    </QueryClientProvider>
  );
}
