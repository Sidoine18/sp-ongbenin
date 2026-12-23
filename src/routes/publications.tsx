import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/pages/content-page";
import { contentPages } from "@/data/pages";
import { pageHead } from "@/lib/seo";

const page = contentPages["publications"];
export const Route = createFileRoute("/publications")({
  head: () => pageHead(`${page.title} ${page.accent}`, page.description, "/publications"),
  component: Page,
});
function Page() {
  return <ContentPage page={page} />;
}
