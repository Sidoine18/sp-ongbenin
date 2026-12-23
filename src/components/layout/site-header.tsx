import { useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, ArrowUpRight, Phone } from "lucide-react";
const logo = { url: "/images/logo-sp-ong-benin.jpg" };
import { institutionalNavigation, mainNavigation } from "@/data/site";
import { cn } from "@/lib/utils";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const overHero = pathname === "/";

  return (
    <header className={cn("inset-x-0 top-0 z-40", overHero ? "absolute text-primary-foreground" : "relative border-b border-border/70 bg-background text-forest")}>
      <div className="container-site flex h-24 items-center justify-between gap-5 md:h-28">
        <Link to="/" className="group flex min-w-0 items-center gap-3" aria-label="SP-ONG — Accueil">
          <span className="shrink-0 overflow-hidden rounded-xl bg-primary-foreground p-0.5 shadow-lg shadow-forest/10">
            <img src={logo.url} alt="Logo officiel SP-ONG" className="size-14 object-contain md:size-16" />
          </span>
          <span className="hidden min-w-0 sm:block">
            <span className="block truncate text-sm font-bold tracking-tight md:text-base">ONG Secours Populaire</span>
            <span className={cn("mt-1 block text-[0.65rem] font-semibold uppercase tracking-[0.17em]", overHero ? "text-primary-foreground/70" : "text-primary")}>Solidarité & Développement</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Navigation principale">
          {mainNavigation.map((item) => (
            <Link key={item.to} to={item.to} className="group relative py-3 text-[0.82rem] font-semibold" activeProps={{ "aria-current": "page" }}>
              {item.label}
              <span className="absolute inset-x-0 bottom-1 h-px origin-left scale-x-0 bg-current transition-transform duration-300 group-hover:scale-x-100" />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href="tel:+2290151218573" className={cn("hidden size-11 items-center justify-center rounded-full border xl:flex", overHero ? "border-primary-foreground/30 hover:bg-primary-foreground/10" : "border-border hover:bg-secondary")} aria-label="Appeler SP-ONG">
            <Phone className="size-4" aria-hidden="true" />
          </a>
          <Link to="/nous-rejoindre" className="hidden min-h-11 items-center gap-2 rounded-full bg-sun px-5 text-sm font-bold text-forest transition-transform duration-300 hover:-translate-y-0.5 md:inline-flex">
            Nous rejoindre <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <button className={cn("inline-flex size-12 items-center justify-center rounded-full border lg:hidden", overHero ? "border-primary-foreground/30" : "border-border")} aria-label="Ouvrir le menu de navigation">
                <Menu className="size-5" aria-hidden="true" />
              </button>
            </DialogTrigger>
            <DialogContent className="inset-y-0 left-auto right-0 h-dvh w-[min(92vw,28rem)] max-w-none translate-x-0 translate-y-0 overflow-y-auto rounded-none border-0 bg-forest p-7 text-primary-foreground data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right sm:rounded-none">
              <DialogTitle className="font-display text-4xl font-medium">Navigation</DialogTitle>
              <DialogDescription className="text-primary-foreground/65">Découvrir SP-ONG et les façons de s’engager.</DialogDescription>
              <nav className="mt-8 flex flex-col" aria-label="Navigation mobile">
                {[{ label: "Accueil", to: "/" as const }, ...mainNavigation, ...institutionalNavigation].map((item, index) => (
                  <Link key={item.to} to={item.to} onClick={() => setOpen(false)} className="flex items-center justify-between border-b border-primary-foreground/15 py-4 text-lg font-medium">
                    <span><span className="mr-4 text-xs text-sun">{String(index + 1).padStart(2, "0")}</span>{item.label}</span>
                    <ArrowUpRight className="size-4 text-primary-foreground/50" aria-hidden="true" />
                  </Link>
                ))}
              </nav>
              <div className="mt-8 grid grid-cols-2 gap-3">
                <Link to="/adhesion" onClick={() => setOpen(false)} className="rounded-full bg-sun px-4 py-3 text-center text-sm font-bold text-forest">Adhérer</Link>
                <Link to="/devenir-benevole" onClick={() => setOpen(false)} className="rounded-full border border-primary-foreground/30 px-4 py-3 text-center text-sm font-bold">Être bénévole</Link>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </header>
  );
}
