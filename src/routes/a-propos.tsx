import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/pages/content-page";
import { contentPages } from "@/data/pages";
import { pageHead } from "@/lib/seo";

const page = contentPages["a-propos"];
export const Route = createFileRoute("/a-propos")({
  head: () => pageHead(`${page.title} ${page.accent}`, page.description, "/a-propos"),
  component: Page,
});
function Page() {
  return <ContentPage page={page} />;
}
