import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/pages/content-page";
import { contentPages } from "@/data/pages";
import { pageHead } from "@/lib/seo";

const page = contentPages["realisations"];
export const Route = createFileRoute("/realisations")({
  head: () => pageHead(`${page.title} ${page.accent}`, page.description, "/realisations"),
  component: Page,
});
function Page() {
  return <ContentPage page={page} />;
}
