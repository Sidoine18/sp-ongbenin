import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/home/home-page";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => pageHead("Agir ensemble, changer des vies", "Découvrez l’ONG Secours Populaire – SP-ONG à Bohicon, ses initiatives, ses domaines d’engagement et les façons de rejoindre le mouvement.", "/"),
  component: HomePage,
});
