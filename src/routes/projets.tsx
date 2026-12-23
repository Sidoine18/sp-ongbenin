import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/pages/content-page";
import { contentPages } from "@/data/pages";
import { pageHead } from "@/lib/seo";

const page = contentPages["projets"];
export const Route = createFileRoute("/projets")({
  head: () => pageHead(`${page.title} ${page.accent}`, page.description, "/projets"),
  component: Page,
});
function Page() {
  return <ContentPage page={page} />;
}
