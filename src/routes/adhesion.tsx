import { createFileRoute } from "@tanstack/react-router";
import { FormPage } from "@/components/pages/form-page";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/adhesion")({
  head: () =>
    pageHead(
      "Devenir membre",
      "Présentez votre demande d’adhésion à SP-ONG et découvrez les modalités de la vie associative.",
      "/adhesion",
    ),
  component: Page,
});
function Page() {
  return <FormPage kind="member" />;
}
