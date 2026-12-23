import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/pages/content-page";
import { contentPages } from "@/data/pages";
import { pageHead } from "@/lib/seo";

const page = contentPages["notre-histoire"];
export const Route = createFileRoute("/notre-histoire")({
  head: () => pageHead(`${page.title} ${page.accent}`, page.description, "/notre-histoire"),
  component: Page,
});
function Page() {
  return <ContentPage page={page} />;
}
