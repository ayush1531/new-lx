import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight, Heart, Share2, ShoppingBag } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ProductDetailSkeleton, ProductSkeleton } from "@/components/ProductSkeleton";
import { useProduct, useRelatedProducts } from "@/hooks/useProducts";
import { formatPrice, type Product } from "@/data/products";
import { useCart } from "@/contexts/CartContext";
import { toast } from "sonner";

const FALLBACK_GRADIENT = "linear-gradient(135deg, #e8e0d8 0%, #c8b89a 100%)";

/* ─── Related product card ─────────────────────────── */
function RelatedCard({ product }: { product: Product }) {
  const [imgError, setImgError] = useState(false);
  const [hovered, setHovered] = useState(false);
  return (
    <Link to={`/product/${product.id}`} className="group block">
      <div
        className="relative overflow-hidden aspect-[3/4] bg-secondary"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {!imgError ? (
          <img
            src={product.image}
            alt={product.name}
            onError={() => setImgError(true)}
            loading="lazy"
            className={`w-full h-full object-cover transition-transform duration-700 ${
              hovered ? "scale-105" : "scale-100"
            }`}
          />
        ) : (
          <div className="w-full h-full" style={{ background: FALLBACK_GRADIENT }} />
        )}
      </div>
      <div className="mt-3 px-0.5">
        <h4 className="font-heading text-sm">{product.name}</h4>
        <p className="text-sm text-muted-foreground mt-1">
          {formatPrice(product.price, product.currency)}
        </p>
      </div>
    </Link>
  );
}

/* ─── Page ─────────────────────────────────────────── */
export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { data: product, isLoading, isError } = useProduct(id ?? "");
  const { data: related = [], isLoading: relatedLoading } = useRelatedProducts(
    product?.categorySlug ?? "",
    id ?? "",
    4
  );

  const { addItem } = useCart();
  const [activeImg, setActiveImg] = useState(0);
  const [imgErrors, setImgErrors] = useState<Record<number, boolean>>({});
  const [selectedColor, setSelectedColor] = useState("");
  const [wishlisted, setWishlisted] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setActiveImg(0);
    setImgErrors({});
    if (product) setSelectedColor(product.colors[0] ?? "");
  }, [id, product]);

  /* ─── Loading ─── */
  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 pt-16">
          <ProductDetailSkeleton />
        </main>
        <Footer />
      </div>
    );
  }

  /* ─── Error / not found ─── */
  if (isError || !product) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center pt-16">
          <div className="text-center px-6">
            <h1 className="font-heading text-2xl mb-4">Product not found</h1>
            <button type="button" onClick={() => navigate(-1)} className="luxury-link">
              Go back
            </button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const galleryImages = product.images.length > 0 ? product.images : [product.image];

  const handleAddToBag = () => {
    addItem(product, selectedColor);
    toast.success(`${product.name} added to your shopping bag.`);
  };

  const handleWishlist = () => {
    setWishlisted((v) => !v);
    toast.success(wishlisted ? "Removed from wishlist." : "Added to wishlist.");
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href).catch(() => null);
    toast.success("Link copied to clipboard.");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 pt-16">
        {/* Breadcrumb */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-4">
          <nav className="flex items-center gap-2 text-xs text-muted-foreground">
            <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
            <span>/</span>
            <Link
              to={`/category/${product.categorySlug}`}
              className="hover:text-foreground transition-colors"
            >
              {product.category}
            </Link>
            <span>/</span>
            <span className="text-foreground">{product.name}</span>
          </nav>
        </div>

        {/* Product layout */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">

            {/* ── Gallery ── */}
            <div className="flex gap-3">
              {/* Thumbnail strip */}
              {galleryImages.length > 1 && (
                <div className="hidden md:flex flex-col gap-2 w-20">
                  {galleryImages.map((img, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setActiveImg(i)}
                      className={`aspect-square overflow-hidden border-2 transition-colors ${
                        activeImg === i
                          ? "border-foreground"
                          : "border-transparent hover:border-border"
                      }`}
                    >
                      {!imgErrors[i] ? (
                        <img
                          src={img}
                          alt=""
                          onError={() =>
                            setImgErrors((e) => ({ ...e, [i]: true }))
                          }
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div
                          className="w-full h-full"
                          style={{ background: FALLBACK_GRADIENT }}
                        />
                      )}
                    </button>
                  ))}
                </div>
              )}

              {/* Main image */}
              <div className="flex-1 relative">
                <div className="relative aspect-[3/4] overflow-hidden bg-secondary">
                  {!imgErrors[activeImg] ? (
                    <img
                      key={activeImg}
                      src={galleryImages[activeImg] ?? product.image}
                      alt={product.name}
                      onError={() =>
                        setImgErrors((e) => ({ ...e, [activeImg]: true }))
                      }
                      className="w-full h-full object-cover animate-fade-in"
                    />
                  ) : (
                    <div
                      className="w-full h-full"
                      style={{ background: FALLBACK_GRADIENT }}
                    />
                  )}

                  {product.isNew && (
                    <span className="absolute top-4 left-4 text-[10px] tracking-widest uppercase bg-background text-foreground px-2.5 py-1 z-10">
                      New
                    </span>
                  )}

                  {/* Mobile arrows */}
                  {galleryImages.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveImg((v) =>
                            v > 0 ? v - 1 : galleryImages.length - 1
                          )
                        }
                        className="md:hidden absolute left-3 top-1/2 -translate-y-1/2 bg-background/80 p-1.5 hover:bg-background transition-colors z-10"
                      >
                        <ChevronLeft size={16} />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveImg((v) =>
                            v < galleryImages.length - 1 ? v + 1 : 0
                          )
                        }
                        className="md:hidden absolute right-3 top-1/2 -translate-y-1/2 bg-background/80 p-1.5 hover:bg-background transition-colors z-10"
                      >
                        <ChevronRight size={16} />
                      </button>
                    </>
                  )}
                </div>

                {/* Mobile dot indicators */}
                {galleryImages.length > 1 && (
                  <div className="md:hidden flex justify-center gap-1.5 mt-3">
                    {galleryImages.map((_, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setActiveImg(i)}
                        className={`w-1.5 h-1.5 rounded-full transition-colors ${
                          activeImg === i ? "bg-foreground" : "bg-border"
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* ── Details ── */}
            <div className="lg:sticky lg:top-24 lg:self-start">
              <p className="text-[10px] tracking-luxury uppercase text-muted-foreground mb-2">
                {product.subcategory}
              </p>
              <h1 className="font-heading text-3xl md:text-4xl mb-3">
                {product.name}
              </h1>
              <p className="text-xl mb-8">
                {formatPrice(product.price, product.currency)}
              </p>

              {/* Colour selector */}
              {product.colors.length > 0 && (
                <div className="mb-8">
                  <p className="text-xs tracking-widest uppercase mb-3">
                    Colour:{" "}
                    <span className="font-medium">{selectedColor}</span>
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {product.colors.map((color) => (
                      <button
                        key={color}
                        type="button"
                        onClick={() => setSelectedColor(color)}
                        className={`px-4 py-2 text-xs border transition-colors ${
                          selectedColor === color
                            ? "border-foreground bg-foreground text-background"
                            : "border-border hover:border-foreground"
                        }`}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-3 mb-8">
                <button
                  type="button"
                  onClick={handleAddToBag}
                  className="flex-1 bg-foreground text-background py-4 text-xs tracking-luxury uppercase font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                >
                  <ShoppingBag size={14} />
                  Add to Shopping Bag
                </button>
                <button
                  type="button"
                  onClick={handleWishlist}
                  aria-label="Wishlist"
                  className="border border-border p-4 hover:bg-secondary transition-colors"
                >
                  <Heart
                    size={18}
                    className={wishlisted ? "fill-foreground stroke-foreground" : ""}
                  />
                </button>
                <button
                  type="button"
                  onClick={handleShare}
                  aria-label="Share"
                  className="border border-border p-4 hover:bg-secondary transition-colors"
                >
                  <Share2 size={18} />
                </button>
              </div>

              {/* Description */}
              {product.description && (
                <p className="text-sm leading-relaxed text-muted-foreground mb-8">
                  {product.description}
                </p>
              )}

              {/* Accordions */}
              {product.details.length > 0 && (
                <details className="border-t border-border group">
                  <summary className="flex items-center justify-between py-4 cursor-pointer text-sm font-medium tracking-wide list-none">
                    <span>Product Details</span>
                    <ChevronRight
                      size={14}
                      className="rotate-90 group-open:-rotate-90 transition-transform duration-200"
                    />
                  </summary>
                  <ul className="pb-5 space-y-2">
                    {product.details.map((d) => (
                      <li
                        key={d}
                        className="text-sm text-muted-foreground flex items-start gap-2.5"
                      >
                        <span className="mt-[7px] w-1 h-1 rounded-full bg-muted-foreground flex-shrink-0" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </details>
              )}

              <details className="border-t border-border group">
                <summary className="flex items-center justify-between py-4 cursor-pointer text-sm font-medium tracking-wide list-none">
                  <span>Delivery &amp; Returns</span>
                  <ChevronRight
                    size={14}
                    className="rotate-90 group-open:-rotate-90 transition-transform duration-200"
                  />
                </summary>
                <div className="pb-5 space-y-1.5 text-sm text-muted-foreground">
                  <p>Complimentary standard delivery on all orders.</p>
                  <p>Express delivery available at checkout.</p>
                  <p>Free returns within 30 days of delivery.</p>
                </div>
              </details>

              <details className="border-t border-b border-border group">
                <summary className="flex items-center justify-between py-4 cursor-pointer text-sm font-medium tracking-wide list-none">
                  <span>Find in Store</span>
                  <ChevronRight
                    size={14}
                    className="rotate-90 group-open:-rotate-90 transition-transform duration-200"
                  />
                </summary>
                <div className="pb-5 text-sm text-muted-foreground">
                  <p>
                    Use our{" "}
                    <a href="#" className="underline hover:opacity-70">
                      store locator
                    </a>{" "}
                    to check availability near you.
                  </p>
                </div>
              </details>
            </div>
          </div>
        </div>

        {/* Related products */}
        {(relatedLoading || related.length > 0) && (
          <section className="border-t border-border bg-secondary/30 py-16">
            <div className="max-w-[1400px] mx-auto px-6 md:px-10">
              <h2 className="font-heading text-xl md:text-2xl text-center mb-10">
                You May Also Like
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {relatedLoading
                  ? Array.from({ length: 4 }).map((_, i) => (
                      <ProductSkeleton key={i} />
                    ))
                  : related.map((p) => (
                      <RelatedCard key={p.id} product={p} />
                    ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
