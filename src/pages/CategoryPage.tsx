import { useEffect, useRef, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ProductSkeleton } from "@/components/ProductSkeleton";
import { useProductsByCategory, useCategories } from "@/hooks/useProducts";
import { formatPrice, type Product } from "@/data/products";

const FALLBACK_GRADIENT = "linear-gradient(135deg, #e8e0d8 0%, #c8b89a 100%)";

/* ─── Product card with scroll-reveal + hover image ── */
function ProductCard({ product }: { product: Product }) {
  const [imgError, setImgError] = useState(false);
  const [hoverImgError, setHoverImgError] = useState(false);
  const [hovered, setHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { setVisible(true); observer.disconnect(); }
      },
      { threshold: 0.08 }
    );
    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      className={`group transition-all duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <Link to={`/product/${product.id}`} className="block">
        {/* Image container */}
        <div
          className="relative overflow-hidden aspect-[3/4] bg-secondary"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          {/* Main */}
          {!imgError ? (
            <img
              src={product.image}
              alt={product.name}
              onError={() => setImgError(true)}
              loading="lazy"
              className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${
                hovered && !hoverImgError && product.hoverImage !== product.image
                  ? "opacity-0 scale-105"
                  : "opacity-100 scale-100 group-hover:scale-105"
              }`}
            />
          ) : (
            <div className="absolute inset-0" style={{ background: FALLBACK_GRADIENT }} />
          )}

          {/* Hover image */}
          {product.hoverImage && product.hoverImage !== product.image && (
            <img
              src={hoverImgError ? "" : product.hoverImage}
              alt=""
              aria-hidden
              onError={() => setHoverImgError(true)}
              loading="lazy"
              className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${
                hovered && !hoverImgError ? "opacity-100 scale-100" : "opacity-0 scale-105"
              }`}
              style={hoverImgError ? { display: "none" } : {}}
            />
          )}

          {/* New badge */}
          {product.isNew && (
            <span className="absolute top-4 left-4 text-[10px] tracking-widest uppercase bg-background text-foreground px-2.5 py-1 z-10">
              New
            </span>
          )}

          {/* Quick view bar */}
          <div className="absolute bottom-0 inset-x-0 bg-background/90 py-2.5 text-center text-[10px] tracking-luxury uppercase translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-10">
            View Product
          </div>
        </div>

        {/* Info */}
        <div className="mt-4 px-0.5">
          <p className="text-[10px] tracking-widest uppercase text-muted-foreground mb-1">
            {product.subcategory}
          </p>
          <h3 className="font-heading text-sm md:text-base mb-1">{product.name}</h3>
          <p className="text-sm text-muted-foreground">
            {formatPrice(product.price, product.currency)}
          </p>
          {product.colors.length > 0 && (
            <p className="text-[10px] text-muted-foreground mt-1">
              {product.colors.length} colour{product.colors.length > 1 ? "s" : ""}
            </p>
          )}
        </div>
      </Link>
    </div>
  );
}

/* ─── Sort options ─────────────────────────────────── */
const SORT_OPTIONS = [
  { label: "Featured", value: "featured" },
  { label: "New Arrivals", value: "new" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
];

/* ─── Page ─────────────────────────────────────────── */
export default function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data: allCategories } = useCategories();
  const { data: products, isLoading, isError } = useProductsByCategory(slug ?? "");

  const [sort, setSort] = useState("featured");
  const [sortOpen, setSortOpen] = useState(false);

  const categoryInfo = allCategories?.find((c) => c.slug === slug);

  const sorted = [...(products ?? [])].sort((a, b) => {
    if (sort === "new")        return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
    if (sort === "price-asc")  return a.price - b.price;
    if (sort === "price-desc") return b.price - a.price;
    return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
  });

  const sortLabel = SORT_OPTIONS.find((o) => o.value === sort)?.label ?? "Featured";

  if (isError) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center pt-16">
          <div className="text-center px-6">
            <p className="text-muted-foreground text-sm mb-4">
              Unable to load products. Please try again later.
            </p>
            <Link to="/" className="luxury-link">Back to Home</Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 pt-16">
        {/* Category header */}
        <div className="relative h-64 md:h-80 overflow-hidden bg-secondary">
          {categoryInfo?.image && (
            <img
              src={categoryInfo.image}
              alt={categoryInfo.name ?? ""}
              className="w-full h-full object-cover"
              style={{ animation: "slowZoomOut 8s ease-out forwards" }}
            />
          )}
          <div className="absolute inset-0 bg-foreground/40" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
            <span className="text-primary-foreground/70 text-[10px] tracking-luxury uppercase mb-3 animate-fade-up">
              Collection
            </span>
            <h1
              className="font-heading text-3xl md:text-5xl text-primary-foreground animate-fade-up"
              style={{ animationDelay: "0.1s" }}
            >
              {categoryInfo?.name ?? slug}
            </h1>
            {!isLoading && (
              <p
                className="text-primary-foreground/70 text-sm mt-3 animate-fade-up"
                style={{ animationDelay: "0.2s" }}
              >
                {sorted.length} piece{sorted.length !== 1 ? "s" : ""}
              </p>
            )}
          </div>
        </div>

        {/* Toolbar */}
        <div className="border-b border-border">
          <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-4 flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              {isLoading ? "Loading…" : `${sorted.length} result${sorted.length !== 1 ? "s" : ""}`}
            </p>

            <div className="relative">
              <button
                type="button"
                onClick={() => setSortOpen((v) => !v)}
                className="flex items-center gap-2 text-sm hover:opacity-70 transition-opacity"
              >
                Sort by: <span className="font-medium">{sortLabel}</span>
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-200 ${sortOpen ? "rotate-180" : ""}`}
                />
              </button>
              {sortOpen && (
                <div className="absolute right-0 top-full mt-2 w-48 bg-background border border-border shadow-lg z-20">
                  {SORT_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => { setSort(opt.value); setSortOpen(false); }}
                      className={`w-full text-left px-4 py-2.5 text-sm hover:bg-secondary transition-colors ${
                        sort === opt.value ? "font-semibold" : ""
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Grid */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-12">
          {isLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-12">
              {Array.from({ length: 8 }).map((_, i) => (
                <ProductSkeleton key={i} />
              ))}
            </div>
          ) : sorted.length === 0 ? (
            <div className="text-center py-24">
              <p className="text-muted-foreground text-sm mb-4">
                No products found in this category yet.
              </p>
              <Link to="/" className="luxury-link">
                Back to Home
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-12">
              {sorted.map((product, i) => (
                <div
                  key={product.id}
                  style={{ transitionDelay: `${(i % 4) * 80}ms` }}
                >
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
