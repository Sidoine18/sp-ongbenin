import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Facebook, Youtube, Mail, MapPin, Phone } from "lucide-react";
const logo = { url: "/images/logo-sp-ong-benin.jpg" };
import { domains } from "@/data/domains";
import { institutionalNavigation, mainNavigation, site } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-forest text-primary-foreground">
      <div className="pointer-events-none absolute -right-32 top-10 size-96 rounded-full border border-primary-foreground/10" aria-hidden="true" />
      <div className="container-site py-16 md:py-24">
        <div className="grid gap-12 border-b border-primary-foreground/15 pb-14 lg:grid-cols-[1.25fr_0.75fr_0.9fr_1fr]">
          <div>
            <Link to="/" className="inline-flex items-center gap-4">
              <img src={logo.url} alt="Logo officiel SP-ONG" className="size-20 rounded-2xl bg-primary-foreground object-contain p-1" />
              <span><span className="block font-display text-2xl">Secours Populaire</span><span className="mt-1 block text-xs uppercase tracking-[0.18em] text-sun">SP-ONG · Bénin</span></span>
            </Link>
            <p className="mt-7 max-w-sm font-display text-3xl leading-tight">Agir ensemble,<br /><em className="text-sun">changer des vies.</em></p>
            <p className="mt-5 max-w-sm text-sm leading-7 text-primary-foreground/65">Une organisation béninoise engagée dans la solidarité et le développement, à Bohicon.</p>
          </div>
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-sun">Découvrir</h2>
            <ul className="mt-6 space-y-3.5 text-sm text-primary-foreground/75">
              {mainNavigation.map((item) => <li key={item.to}><Link className="transition-colors hover:text-sun" to={item.to}>{item.label}</Link></li>)}
              {institutionalNavigation.slice(0, 3).map((item) => <li key={item.to}><Link className="transition-colors hover:text-sun" to={item.to}>{item.label}</Link></li>)}
            </ul>
          </div>
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-sun">Nos domaines</h2>
            <ul className="mt-6 space-y-3.5 text-sm text-primary-foreground/75">
              {domains.map((domain) => <li key={domain.slug}><Link to="/domaines/$domaine" params={{ domaine: domain.slug }} className="transition-colors hover:text-sun">{domain.shortTitle}</Link></li>)}
            </ul>
          </div>
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-sun">Nous contacter</h2>
            <ul className="mt-6 space-y-5 text-sm text-primary-foreground/75">
              <li className="flex gap-3"><MapPin className="mt-0.5 size-4 shrink-0 text-sun" aria-hidden="true" /><span>Bohicon, Bénin</span></li>
              <li><a href={`tel:${site.phoneHref}`} className="flex gap-3 hover:text-sun"><Phone className="mt-0.5 size-4 shrink-0 text-sun" aria-hidden="true" />{site.phone}</a></li>
              <li><a href={`mailto:${site.email}`} className="flex break-all gap-3 hover:text-sun"><Mail className="mt-0.5 size-4 shrink-0 text-sun" aria-hidden="true" />{site.email}</a></li>
              <li><a href={`mailto:${site.secretariatEmail}`} className="flex break-all gap-3 hover:text-sun"><Mail className="mt-0.5 size-4 shrink-0 text-sun" aria-hidden="true" />{site.secretariatEmail}</a></li>
            </ul>
            <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary-foreground hover:text-sun"><Facebook className="size-4" aria-hidden="true" />Suivre SP-ONG sur Facebook</a>
            <a href={site.youtube} target="_blank" rel="noopener noreferrer" className="mt-3 flex items-center gap-2 text-sm font-semibold text-primary-foreground hover:text-sun"><Youtube className="size-4" aria-hidden="true" />Notre chaîne YouTube</a>
            <Link to="/nous-rejoindre" className="mt-7 inline-flex items-center gap-2 font-semibold text-sun">Nous rejoindre <ArrowUpRight className="size-4" aria-hidden="true" /></Link>
          </div>
        </div>
        <div className="flex flex-col gap-5 pt-7 text-xs text-primary-foreground/55 md:flex-row md:items-center md:justify-between">
          <p>© 2026 ONG Secours Populaire – SP-ONG. Tous droits réservés.</p>
          <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Liens juridiques">
            <Link to="/mentions-legales" className="hover:text-primary-foreground">Mentions légales</Link>
            <Link to="/politique-confidentialite" className="hover:text-primary-foreground">Confidentialité</Link>
            <Link to="/cookies" className="hover:text-primary-foreground">Cookies</Link>
            <Link to="/accessibilite" className="hover:text-primary-foreground">Accessibilité</Link>
            <Link to="/plan-du-site" className="hover:text-primary-foreground">Plan du site</Link>
          </nav>
          <p className="text-primary-foreground/45">Site réalisé par KONFORTECH BÉNIN</p>
        </div>
      </div>
    </footer>
  );
}
