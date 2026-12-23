import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/pages/content-page";
import { contentPages } from "@/data/pages";
import { pageHead } from "@/lib/seo";

const page = contentPages["mentions-legales"];
export const Route = createFileRoute("/mentions-legales")({
  head: () => pageHead(`${page.title} ${page.accent}`, page.description, "/mentions-legales"),
  component: Page,
});
function Page() {
  return <ContentPage page={page} />;
}
