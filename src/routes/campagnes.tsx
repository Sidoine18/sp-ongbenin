import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/pages/content-page";
import { contentPages } from "@/data/pages";
import { pageHead } from "@/lib/seo";

const page = contentPages["campagnes"];
export const Route = createFileRoute("/campagnes")({
  head: () => pageHead(`${page.title} ${page.accent}`, page.description, "/campagnes"),
  component: Page,
});
function Page() {
  return <ContentPage page={page} />;
}
