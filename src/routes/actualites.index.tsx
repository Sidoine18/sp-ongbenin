import { createFileRoute } from "@tanstack/react-router";
import { NewsPage } from "@/components/pages/news-page";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/actualites/")({
  head: () =>
    pageHead(
      "Actualités et vie associative",
      "Retrouvez les activités réalisées par SP-ONG en 2026, de la formation à la solidarité.",
      "/actualites",
    ),
  component: NewsPage,
});
