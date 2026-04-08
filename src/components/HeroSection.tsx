import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

const HERO_WOMEN =
  "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1920&q=80";

const HeroSection = () => {
  const [loaded, setLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const img = new Image();
    img.src = HERO_WOMEN;
    img.onload = () => setLoaded(true);
    img.onerror = () => {
      setImgError(true);
      setLoaded(true);
    };
  }, []);

  return (
    <section className="relative w-full h-screen overflow-hidden">
      {/* Skeleton while loading */}
      {!loaded && (
        <div className="absolute inset-0 skeleton-shimmer" />
      )}

      {/* Hero image with slow zoom-out */}
      {!imgError ? (
        <img
          src={HERO_WOMEN}
          alt="Women's Collection — Luxury Fashion"
          className={`w-full h-full object-cover transition-opacity duration-1000 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
          style={{ animation: loaded ? "slowZoomOut 12s ease-out forwards" : "none" }}
        />
      ) : (
        <div
          className="w-full h-full"
          style={{
            background:
              "linear-gradient(135deg, #1a1208 0%, #3d2b0e 40%, #6b4c1e 100%)",
          }}
        />
      )}

      {/* Gradient overlay */}
      <div
        className="absolute inset-0"
        style={{ background: "var(--hero-overlay)" }}
      />

      {/* Content */}
      <div
        ref={textRef}
        className="absolute inset-0 flex flex-col items-center justify-end pb-24 text-center px-6"
      >
        <span
          className="text-primary-foreground tracking-luxury uppercase text-[10px] mb-4 animate-fade-up"
          style={{ animationDelay: "0.3s" }}
        >
          Women
        </span>
        <h2
          className="font-heading text-4xl md:text-6xl text-primary-foreground mb-6 animate-fade-up leading-tight"
          style={{ animationDelay: "0.5s" }}
        >
          Early Access
          <br />
          <em>New Collection</em>
        </h2>
        <Link
          to="/category/womens-handbags"
          className="luxury-link-light animate-fade-up"
          style={{ animationDelay: "0.75s" }}
        >
          Discover the New Editions
        </Link>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-up"
        style={{ animationDelay: "1.1s" }}
        aria-hidden
      >
        <div className="w-px h-10 bg-primary-foreground/40 overflow-hidden relative">
          <div
            className="absolute top-0 w-full bg-primary-foreground/80"
            style={{ height: "40%", animation: "scrollBar 1.8s ease-in-out infinite" }}
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
