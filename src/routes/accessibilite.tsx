import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/pages/content-page";
import { contentPages } from "@/data/pages";
import { pageHead } from "@/lib/seo";

const page = contentPages["accessibilite"];
export const Route = createFileRoute("/accessibilite")({
  head: () => pageHead(`${page.title} ${page.accent}`, page.description, "/accessibilite"),
  component: Page,
});
function Page() {
  return <ContentPage page={page} />;
}
