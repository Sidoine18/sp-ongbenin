import { createFileRoute } from "@tanstack/react-router";
import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { YouTubeEmbed } from "@/components/common/youtube-embed";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/galerie")({
  head: () =>
    pageHead(
      "Galerie",
      "Découvrez les photographies des réalisations de SP-ONG, ses membres et les supports officiels de ses activités en 2026.",
      "/galerie",
    ),
  component: Page,
});

function Page() {
  return (
    <main>
      <section className="bg-paper py-20 md:py-28">
        <div className="container-site">
          <p className="eyebrow text-primary">En images</p>
          <h1 className="mt-7 font-display text-[clamp(4rem,8vw,8rem)] leading-[0.95] text-forest">
            Les visages de
            <br />
            <em>notre engagement.</em>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-muted-foreground">
            Des moments de partage à Mougnon et à La Providence IKM, les membres de SP-ONG
            et les supports officiels de nos activités. Découvrez notre engagement sur le terrain.
          </p>
        </div>
      </section>
      <section className="bg-sage py-16 md:py-24"><div className="container-site max-w-4xl"><h2 className="font-display text-4xl text-forest">En vidéo</h2><div className="mt-8"><YouTubeEmbed id="qZi7UpXOvwY" title="SP-ONG célèbre Noël avec les élèves de La Providence IKM" /></div></div></section>
      <section className="bg-background py-16 md:py-24">
        <div className="container-site">
          <GalleryGrid />
        </div>
      </section>
    </main>
  );
}
