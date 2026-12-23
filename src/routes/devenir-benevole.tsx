import { createFileRoute } from "@tanstack/react-router";
import { FormPage } from "@/components/pages/form-page";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/devenir-benevole")({
  head: () =>
    pageHead(
      "Devenir bénévole",
      "Proposez votre temps et vos compétences aux responsables de SP-ONG.",
      "/devenir-benevole",
    ),
  component: Page,
});
function Page() {
  return <FormPage kind="volunteer" />;
}
