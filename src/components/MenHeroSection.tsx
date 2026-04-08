import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

const HERO_MEN =
  "https://images.unsplash.com/photo-1617137968427-85924c2a5054?auto=format&fit=crop&w=1920&q=80";

const MenHeroSection = () => {
  const [visible, setVisible] = useState(false);
  const [imgError, setImgError] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="relative w-full h-[85vh] overflow-hidden">
      {!imgError ? (
        <img
          src={HERO_MEN}
          alt="Men's Collection"
          loading="lazy"
          onError={() => setImgError(true)}
          className={`w-full h-full object-cover transition-all duration-1000 ${
            visible ? "opacity-100 scale-100" : "opacity-0 scale-105"
          }`}
        />
      ) : (
        <div
          className="w-full h-full"
          style={{
            background: "linear-gradient(135deg, #0d1117 0%, #1a2030 50%, #2d3748 100%)",
          }}
        />
      )}

      <div
        className="absolute inset-0"
        style={{ background: "var(--hero-overlay)" }}
      />

      <div className="absolute inset-0 flex flex-col items-center justify-end pb-24 text-center px-6">
        <span
          className={`text-primary-foreground tracking-luxury uppercase text-[10px] mb-4 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
          style={{ transitionDelay: "0.2s" }}
        >
          Men
        </span>
        <h2
          className={`font-heading text-4xl md:text-6xl text-primary-foreground mb-6 leading-tight transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
          style={{ transitionDelay: "0.35s" }}
        >
          The Art of Travel
        </h2>
        <Link
          to="/category/mens-bags"
          className={`luxury-link-light transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
          style={{ transitionDelay: "0.5s" }}
        >
          Explore the Collection
        </Link>
      </div>
    </section>
  );
};

export default MenHeroSection;
