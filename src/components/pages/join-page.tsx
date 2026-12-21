import { Link } from "@tanstack/react-router";
import { ArrowUpRight, HandHeart, HeartHandshake, UsersRound } from "lucide-react";
import { Reveal } from "@/components/common/reveal";

const options = [
  {
    to: "/adhesion" as const,
    title: "Devenir membre",
    text: "Présenter une demande d’adhésion et découvrir le cadre de vie associative de SP-ONG.",
    icon: UsersRound,
  },
  {
    to: "/devenir-benevole" as const,
    title: "Devenir bénévole",
    text: "Proposer du temps, des compétences ou une disponibilité ponctuelle selon les besoins des actions.",
    icon: HandHeart,
  },
  {
    to: "/partenariats" as const,
    title: "Devenir partenaire",
    text: "Construire une collaboration entre organisations autour d’un objectif clairement défini.",
    icon: HeartHandshake,
  },
];

export function JoinPage() {
  return (
    <main>
      <section className="bg-forest py-20 text-primary-foreground md:py-28">
        <div className="container-site">
          <p className="eyebrow text-sun">Nous rejoindre</p>
          <h1 className="mt-7 max-w-5xl font-display text-[clamp(4rem,8vw,8rem)] leading-[0.9] tracking-tight">
            Votre place dans
            <br />
            <em className="text-sun">le mouvement.</em>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-8 text-primary-foreground/65">
            Il n’existe pas une seule façon de s’engager. Choisissez votre point de départ et
            commencez par échanger avec SP-ONG.
          </p>
        </div>
      </section>
      <section className="bg-background py-20 md:py-28">
        <div className="container-site">
          <div className="grid gap-5 md:grid-cols-3">
            {options.map((option, index) => {
              const Icon = option.icon;
              return (
                <Reveal key={option.to} delay={index * 0.07}>
                  <Link
                    to={option.to}
                    className="group flex h-full min-h-96 flex-col rounded-[2rem] bg-paper p-8 transition-colors hover:bg-sage md:p-10"
                  >
                    <Icon className="size-10 text-primary" strokeWidth={1.3} aria-hidden="true" />
                    <div className="mt-auto pt-16">
                      <h2 className="font-display text-4xl text-forest">{option.title}</h2>
                      <p className="mt-5 text-sm leading-7 text-muted-foreground">{option.text}</p>
                      <span className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-primary">
                        Commencer{" "}
                        <ArrowUpRight
                          className="size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
          <Reveal className="mt-8 flex flex-col gap-5 rounded-[2rem] bg-sun p-8 text-forest md:flex-row md:items-center md:justify-between md:p-10">
            <div>
              <h2 className="font-display text-3xl">
                Vous préférez demander des informations sur les dons ?
              </h2>
              <p className="mt-2 text-sm text-forest/70">
                Aucun paiement en ligne : échangez d’abord directement avec l’organisation.
              </p>
            </div>
            <Link
              to="/faire-un-don"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-bold text-primary-foreground"
            >
              Demander les modalités <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
