import { createFileRoute } from "@tanstack/react-router";
import { DonationPage } from "@/components/pages/donation-page";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/faire-un-don")({
  head: () =>
    pageHead(
      "Faire un don",
      "Soutenez SP-ONG par Mobile Money : payez avec MTN MoMo ou Moov Money en quelques secondes.",
      "/faire-un-don",
    ),
  component: Page,
});
function Page() {
  return <DonationPage />;
}
