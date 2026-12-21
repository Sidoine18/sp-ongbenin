import { createFileRoute, notFound } from "@tanstack/react-router";
import { DomainDetailPage } from "@/components/pages/domains-page";
import { NotFoundPage } from "@/components/pages/not-found-page";
import { getDomain } from "@/data/domains";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/domaines/$domaine")({
  loader: ({ params }) => {
    const domain = getDomain(params.domaine);
    if (!domain) throw notFound();
    return domain.slug;
  },
  head: ({ loaderData }) => {
    const domain = loaderData ? getDomain(loaderData) : undefined;
    return domain
      ? pageHead(domain.title, domain.description, `/domaines/${domain.slug}`)
      : {
          meta: [{ title: "Domaine introuvable | SP-ONG" }, { name: "robots", content: "noindex" }],
        };
  },
  component: Page,
  notFoundComponent: NotFoundPage,
  errorComponent: NotFoundPage,
});

function Page() {
  const domain = getDomain(Route.useLoaderData());
  return domain ? <DomainDetailPage domain={domain} /> : <NotFoundPage />;
}
