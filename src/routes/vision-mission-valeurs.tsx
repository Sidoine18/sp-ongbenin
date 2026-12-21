import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/pages/content-page";
import { contentPages } from "@/data/pages";
import { pageHead } from "@/lib/seo";

const page = contentPages["vision-mission-valeurs"];
export const Route = createFileRoute("/vision-mission-valeurs")({
  head: () => pageHead(`${page.title} ${page.accent}`, page.description, "/vision-mission-valeurs"),
  component: Page,
});
function Page() {
  return <ContentPage page={page} />;
}
