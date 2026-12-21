import { createFileRoute } from "@tanstack/react-router";
import { DomainsPage } from "@/components/pages/domains-page";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/domaines-intervention")({
  head: () =>
    pageHead(
      "Nos domaines d’intervention",
      "Six orientations de solidarité et de développement proposées pour SP-ONG au Bénin.",
      "/domaines-intervention",
    ),
  component: DomainsPage,
});
