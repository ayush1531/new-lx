const HERO_MEN =
  "https://images.unsplash.com/photo-1617137968427-85924c2a5054?auto=format&fit=crop&w=1920&q=80";

const MenHeroSection = () => {
  return (
    <section className="relative w-full h-[80vh]">
      <img
        src={HERO_MEN}
        alt="Men's Collection"
        loading="lazy"
        className="w-full h-full object-cover"
        width={1920}
        height={1080}
      />
      <div
        className="absolute inset-0"
        style={{ background: "var(--hero-overlay)" }}
      />
      <div className="absolute inset-0 flex flex-col items-center justify-end pb-20 text-center">
        <span className="text-primary-foreground tracking-luxury uppercase text-xs mb-3">
          Men
        </span>
        <h2 className="font-heading text-3xl md:text-5xl text-primary-foreground mb-6">
          The Art of Travel
        </h2>
        <a href="#" className="luxury-link-light pb-0.5">
          Explore the Collection
        </a>
      </div>
    </section>
  );
};

export default MenHeroSection;
