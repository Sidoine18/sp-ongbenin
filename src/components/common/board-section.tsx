import { boardMembers } from "@/data/board";
import { Reveal } from "./reveal";
import { ArrowLink } from "./arrow-link";

export function BoardSection({ showLink = false }: { showLink?: boolean }) {
  return (
    <section className="bg-background py-20 md:py-28" aria-labelledby="board-heading">
      <div className="container-site">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div><p className="eyebrow text-primary">Les visages de notre engagement</p><h2 id="board-heading" className="mt-6 max-w-3xl font-display text-4xl leading-tight tracking-tight text-forest md:text-6xl">Le conseil<br /><em>d’administration.</em></h2></div>
          {showLink && <ArrowLink to="/gouvernance">Découvrir notre gouvernance</ArrowLink>}
        </Reveal>
        <div className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {boardMembers.map((member, index) => (
            <Reveal key={member.name} delay={index * 0.05}>
              <article className="group">
                <div className="relative overflow-hidden rounded-2xl bg-sage">
                  <img src={member.image} alt={`Portrait de ${member.name}`} loading="lazy" className={`aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] ${member.position}`} />
                  <span className="absolute bottom-4 left-4 rounded-full bg-background/95 px-3 py-1.5 text-xs font-bold text-forest">SP-ONG</span>
                </div>
                <h3 className="mt-5 text-lg font-bold leading-6 text-forest">{member.name}</h3>
                <p className="mt-2 border-t border-border pt-3 text-sm leading-6 text-primary">{member.role}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
