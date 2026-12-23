import { createFileRoute } from "@tanstack/react-router";
import { EventsPage } from "@/components/pages/events-page";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/evenements")({
  head: () =>
    pageHead(
      "Nos événements réalisés",
      "Les trois temps forts réalisés par SP-ONG en 2026 : congrès, kits scolaires et Noël solidaire.",
      "/evenements",
    ),
  component: EventsPage,
});
