import { createFileRoute, notFound } from "@tanstack/react-router";
import { NewsDetailPage } from "@/components/pages/news-page";
import { NotFoundPage } from "@/components/pages/not-found-page";
import { getEvent } from "@/data/events";
import { site } from "@/data/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/actualites/$slug")({
  loader: ({ params }) => {
    const event = getEvent(params.slug);
    if (!event) throw notFound();
    return event;
  },
  head: ({ loaderData }) =>
    loaderData
      ? {
          ...pageHead(loaderData.title, loaderData.description, `/actualites/${loaderData.slug}`),
          scripts: [
            ...(loaderData.video
              ? [{ type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "VideoObject", name: loaderData.video.title, description: loaderData.description, thumbnailUrl: `https://i.ytimg.com/vi/${loaderData.video.id}/hqdefault.jpg`, uploadDate: loaderData.isoDate, embedUrl: `https://www.youtube.com/embed/${loaderData.video.id}` }) }]
              : []),
            {
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Article",
                headline: loaderData.title,
                description: loaderData.description,
                datePublished: loaderData.isoDate,
                image: `${site.domain}${loaderData.image}`,
                author: { "@type": "Organization", name: "SP-ONG" },
              }),
            },
          ],
        }
      : {
          meta: [
            { title: "Activité introuvable | SP-ONG" },
            { name: "robots", content: "noindex" },
          ],
        },
  component: Page,
  notFoundComponent: NotFoundPage,
  errorComponent: NotFoundPage,
});

function Page() {
  return <NewsDetailPage event={Route.useLoaderData()} />;
}
