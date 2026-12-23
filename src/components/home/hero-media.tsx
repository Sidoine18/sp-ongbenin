const heroImage = { url: "/images/sp-ong-benin-accueil.jpg" };

export function HeroMedia() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-forest">
      <img src={heroImage.url} alt="L’équipe de SP-ONG mobilisée lors de l’activité de Noël" fetchPriority="high" width={1024} height={768} className="absolute inset-0 size-full object-cover object-[center_35%]" />
      <div className="absolute inset-0 bg-linear-to-b from-forest/55 via-forest/10 to-forest/95" />
      <div className="absolute inset-0 bg-linear-to-r from-forest/50 via-forest/10 to-transparent" />
    </div>
  );
}
