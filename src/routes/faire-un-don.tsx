import { createFileRoute } from "@tanstack/react-router";
import { FormPage } from "@/components/pages/form-page";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/faire-un-don")({
  head: () =>
    pageHead(
      "Faire un don",
      "Demandez à SP-ONG les modalités officielles de contribution, sans paiement en ligne.",
      "/faire-un-don",
    ),
  component: Page,
});
function Page() {
  return <FormPage kind="donation" />;
}
