import { realizationPhotos } from "@/data/realization-photos";
import { Reveal } from "./reveal";
import { ArrowLink } from "./arrow-link";

export function RealizationPhotos({ eventSlug }: { eventSlug?: string }) {
  const photos = eventSlug ? realizationPhotos.filter((photo) => photo.eventSlug === eventSlug) : realizationPhotos;
  if (!photos.length) return null;
  return (
    <section className="bg-background py-20 md:py-28">
      <div className="container-site">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end"><div><p className="eyebrow text-primary">Sur le terrain</p><h2 className="mt-6 font-display text-4xl text-forest md:text-6xl">La solidarité <em>en images.</em></h2></div><ArrowLink to="/galerie">Voir toute la galerie</ArrowLink></Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {photos.map((photo, index) => <Reveal key={photo.src} delay={index * 0.04} className={index === 0 ? "md:col-span-2" : ""}><figure><img src={photo.src} alt={photo.alt} loading="lazy" width={1600} height={1200} className={`w-full rounded-2xl object-cover ${index === 0 ? "aspect-[4/3] md:aspect-[2/1]" : "aspect-[4/3]"}`} /><figcaption className="mt-4 flex flex-wrap justify-between gap-2 text-sm"><span className="font-semibold text-forest">{photo.title}</span><span className="text-muted-foreground">{photo.date}</span></figcaption></figure></Reveal>)}
        </div>
      </div>
    </section>
  );
}
