/** Remote asset: bundled files under src/assets were missing and broke the build. */
const HERO_WOMEN =
  "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1920&q=80";

const HeroSection = () => {
  return (
    <section className="relative w-full h-screen">
      <img
        src={HERO_WOMEN}
        alt="Women's Collection - Luxury Fashion"
        className="w-full h-full object-cover"
        width={1920}
        height={1080}
      />
      <div
        className="absolute inset-0"
        style={{ background: "var(--hero-overlay)" }}
      />
      <div className="absolute inset-0 flex flex-col items-center justify-end pb-20 text-center">
        <span className="text-primary-foreground tracking-luxury uppercase text-xs mb-3 animate-fade-up">
          Women
        </span>
        <h2 className="font-heading text-3xl md:text-5xl text-primary-foreground mb-6 animate-fade-up" style={{ animationDelay: "0.15s" }}>
          Early Access: New Collection
        </h2>
        <a
          href="#"
          className="luxury-link-light pb-0.5 animate-fade-up"
          style={{ animationDelay: "0.3s" }}
        >
          Discover the New Editions
        </a>
      </div>
    </section>
  );
};

export default HeroSection;
