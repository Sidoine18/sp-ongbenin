import { createFileRoute } from "@tanstack/react-router";
import { FormPage } from "@/components/pages/form-page";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead(
      "Contact",
      "Contactez SP-ONG à Bohicon, au Bénin, pour une question ou une proposition.",
      "/contact",
    ),
  component: Page,
});
function Page() {
  return <FormPage kind="contact" />;
}
