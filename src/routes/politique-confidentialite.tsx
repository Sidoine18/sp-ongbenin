import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/pages/content-page";
import { contentPages } from "@/data/pages";
import { pageHead } from "@/lib/seo";

const page = contentPages["politique-confidentialite"];
export const Route = createFileRoute("/politique-confidentialite")({
  head: () =>
    pageHead(`${page.title} ${page.accent}`, page.description, "/politique-confidentialite"),
  component: Page,
});
function Page() {
  return <ContentPage page={page} />;
}
