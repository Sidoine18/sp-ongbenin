import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/pages/content-page";
import { contentPages } from "@/data/pages";
import { pageHead } from "@/lib/seo";

const page = contentPages["gouvernance"];
export const Route = createFileRoute("/gouvernance")({
  head: () => pageHead(`${page.title} ${page.accent}`, page.description, "/gouvernance"),
  component: Page,
});
function Page() {
  return <ContentPage page={page} />;
}
