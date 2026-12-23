import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/pages/content-page";
import { contentPages } from "@/data/pages";
import { pageHead } from "@/lib/seo";

const page = contentPages["notre-equipe"];
export const Route = createFileRoute("/notre-equipe")({
  head: () => pageHead(`${page.title} ${page.accent}`, page.description, "/notre-equipe"),
  component: Page,
});
function Page() {
  return <ContentPage page={page} />;
}
