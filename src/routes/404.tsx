import { createFileRoute } from "@tanstack/react-router";
import { NotFoundPage } from "@/components/pages/not-found-page";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/404")({
  head: () => ({
    ...pageHead("Page introuvable", "Retrouvez votre chemin sur le site de SP-ONG.", "/404"),
    meta: [
      ...pageHead("Page introuvable", "Retrouvez votre chemin sur le site de SP-ONG.", "/404").meta,
      { name: "robots", content: "noindex" },
    ],
  }),
  component: NotFoundPage,
});
