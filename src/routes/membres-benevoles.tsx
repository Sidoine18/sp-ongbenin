import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/pages/content-page";
import { contentPages } from "@/data/pages";
import { pageHead } from "@/lib/seo";

const page = contentPages["membres-benevoles"];
export const Route = createFileRoute("/membres-benevoles")({
  head: () => pageHead(`${page.title} ${page.accent}`, page.description, "/membres-benevoles"),
  component: Page,
});
function Page() {
  return <ContentPage page={page} />;
}
