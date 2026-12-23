import { createFileRoute } from "@tanstack/react-router";
import { FormPage } from "@/components/pages/form-page";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/partenariats")({
  head: () =>
    pageHead(
      "Devenir partenaire",
      "Échangez avec SP-ONG sur une proposition de collaboration institutionnelle ou associative.",
      "/partenariats",
    ),
  component: Page,
});
function Page() {
  return <FormPage kind="partner" />;
}
