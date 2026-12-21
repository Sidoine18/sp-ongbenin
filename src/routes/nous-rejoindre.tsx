import { createFileRoute } from "@tanstack/react-router";
import { JoinPage } from "@/components/pages/join-page";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/nous-rejoindre")({
  head: () =>
    pageHead(
      "Nous rejoindre",
      "Découvrez comment rejoindre SP-ONG : adhésion, bénévolat, partenariat ou contribution.",
      "/nous-rejoindre",
    ),
  component: JoinPage,
});
