import { createFileRoute } from "@tanstack/react-router";
import { SitemapPage } from "@/components/pages/sitemap-page";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/plan-du-site")({
  head: () =>
    pageHead(
      "Plan du site",
      "Toutes les pages de SP-ONG : présentation, domaines, activités, engagement et informations pratiques.",
      "/plan-du-site",
    ),
  component: SitemapPage,
});
