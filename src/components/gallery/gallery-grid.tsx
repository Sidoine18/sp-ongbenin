import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { galleryItems } from "@/data/events";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

const categories = ["Tout", "Réalisations", "Équipe", "Supports officiels"] as const;

export function GalleryGrid() {
  const [category, setCategory] = useState<(typeof categories)[number]>("Tout");
  const [selectedSrc, setSelectedSrc] = useState<string | null>(null);
  const filtered = useMemo(() => galleryItems.filter((item) => category === "Tout" || item.category === category), [category]);
  const selectedIndex = filtered.findIndex((item) => item.src === selectedSrc);
  const selected = selectedIndex >= 0 ? filtered[selectedIndex] : undefined;

  function move(direction: number) {
    if (selectedIndex < 0 || filtered.length === 0) return;
    const nextIndex = (selectedIndex + direction + filtered.length) % filtered.length;
    setSelectedSrc(filtered[nextIndex]?.src ?? null);
  }

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (!selectedSrc) return;
      if (event.key === "ArrowLeft") move(-1);
      if (event.key === "ArrowRight") move(1);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  return (
    <>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrer la galerie">
        {categories.map((item) => <button key={item} type="button" onClick={() => { setCategory(item); setSelectedSrc(null); }} aria-pressed={category === item} className={cn("min-h-11 rounded-full border px-5 text-sm font-semibold transition-colors", category === item ? "border-forest bg-forest text-primary-foreground" : "border-border text-forest hover:bg-sage")}>{item}</button>)}
      </div>
      <div className="mt-10 grid auto-rows-[15rem] grid-cols-1 gap-4 sm:grid-cols-2 md:auto-rows-[18rem] lg:grid-cols-3">
        {filtered.map((item, index) => <button key={item.src} type="button" onClick={() => setSelectedSrc(item.src)} className={cn("group relative overflow-hidden rounded-[1.5rem] bg-muted text-left", index === 0 && "sm:col-span-2 sm:row-span-2")} aria-label={`Agrandir : ${item.title}`}><img src={item.src} alt={item.alt} loading={index < 2 ? "eager" : "lazy"} className="size-full object-cover transition-transform duration-700 group-hover:scale-105" /><span className="absolute inset-0 bg-linear-to-t from-forest/85 via-transparent to-transparent opacity-80" /><span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-primary-foreground"><span><strong className="block font-display text-2xl font-medium">{item.title}</strong><span className="mt-1 block text-xs text-primary-foreground/65">{item.date} · {item.category}</span></span><Expand className="size-5 shrink-0" aria-hidden="true" /></span></button>)}
      </div>
      <Dialog open={selectedSrc !== null} onOpenChange={(open) => { if (!open) setSelectedSrc(null); }}>
        <DialogContent className="flex h-[92dvh] w-[94vw] max-w-6xl flex-col overflow-hidden rounded-2xl bg-forest p-4 text-primary-foreground sm:rounded-2xl md:p-6">
          {selected && <><DialogTitle className="pr-10 font-display text-2xl font-medium md:text-3xl">{selected.title}</DialogTitle><DialogDescription className="text-primary-foreground/60">{selected.date} · {selected.category}</DialogDescription><div className="flex min-h-0 flex-1 items-center justify-center"><img src={selected.src} alt={selected.alt} className="max-h-full max-w-full rounded-lg object-contain" /></div><div className="flex items-center justify-between border-t border-primary-foreground/15 pt-4"><button type="button" onClick={() => move(-1)} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-primary-foreground/25 px-4 text-sm"><ChevronLeft className="size-4" aria-hidden="true" />Précédente</button><span className="text-xs text-primary-foreground/55">{selectedIndex + 1} / {filtered.length}</span><button type="button" onClick={() => move(1)} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-primary-foreground/25 px-4 text-sm">Suivante<ChevronRight className="size-4" aria-hidden="true" /></button></div></>}
        </DialogContent>
      </Dialog>
    </>
  );
}
