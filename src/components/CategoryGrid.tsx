import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useCategories } from "@/hooks/useProducts";
import { CategoryTileSkeleton } from "@/components/ProductSkeleton";
import type { CategoryInfo } from "@/data/products";

const FALLBACK_GRADIENT = "linear-gradient(135deg, #e8e0d8 0%, #c8b89a 100%)";

function CategoryTile({
  name,
  image,
  slug,
  index,
}: CategoryInfo & { index: number }) {
  const [imgError, setImgError] = useState(false);
  const tileRef = useRef<HTMLAnchorElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (tileRef.current) observer.observe(tileRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <Link
      ref={tileRef}
      to={`/category/${slug}`}
      className={`group relative overflow-hidden aspect-[4/5] block transition-all duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      {!imgError ? (
        <img
          src={image}
          alt={name}
          loading="lazy"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
      ) : (
        <div
          className="w-full h-full transition-transform duration-700 group-hover:scale-[1.04]"
          style={{ background: FALLBACK_GRADIENT }}
        />
      )}

      <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/15 transition-colors duration-500" />

      <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-foreground/65 via-foreground/20 to-transparent">
        <span className="relative inline-block text-primary-foreground text-xs tracking-luxury uppercase font-medium">
          {name}
          <span className="absolute bottom-0 left-0 w-full h-px bg-primary-foreground scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500" />
        </span>
      </div>
    </Link>
  );
}

export default function CategoryGrid() {
  const { data: categories, isLoading } = useCategories();

  return (
    <section className="py-20 px-6 md:px-10">
      <h2 className="font-heading text-2xl md:text-3xl text-center mb-14">
        Explore a Selection of the Maison&apos;s Creations
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 max-w-[1400px] mx-auto">
        {isLoading
          ? Array.from({ length: 6 }).map((_, i) => (
              <CategoryTileSkeleton key={i} />
            ))
          : (categories ?? []).map((cat, i) => (
              <CategoryTile key={cat.slug} {...cat} index={i} />
            ))}
      </div>
    </section>
  );
}
