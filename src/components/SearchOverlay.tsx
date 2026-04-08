import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Search, X, Loader2 } from "lucide-react";
import { useSearch } from "@/hooks/useProducts";
import { formatPrice } from "@/data/products";

interface SearchOverlayProps {
  onClose: () => void;
}

const FALLBACK = "linear-gradient(135deg,#e8e0d8 0%,#c8b89a 100%)";

const POPULAR = [
  "Petite Malle", "Capucines", "Neverfull",
  "Pochette", "Wallet", "Scarves",
];

export default function SearchOverlay({ onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const { data: results = [], isFetching } = useSearch(query);

  // Auto-focus input
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  // Lock scroll
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const showResults   = query.trim().length >= 2;
  const showPopular   = !showResults;
  const hasResults    = results.length > 0;

  return (
    <div
      className="fixed inset-0 z-50 bg-background/98 backdrop-blur-sm flex flex-col"
      style={{ animation: "fadeIn 0.18s ease-out" }}
    >
      {/* Top bar */}
      <div className="flex items-center border-b border-border px-6 md:px-10 h-16 gap-4 flex-shrink-0">
        <Search size={18} className="text-muted-foreground flex-shrink-0" />
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search products, collections…"
          className="flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground/60"
          autoComplete="off"
        />
        {isFetching && (
          <Loader2 size={16} className="animate-spin text-muted-foreground flex-shrink-0" />
        )}
        <button
          type="button"
          onClick={onClose}
          className="flex-shrink-0 flex items-center gap-2 hover:opacity-60 transition-opacity ml-2"
          aria-label="Close search"
        >
          <X size={18} />
          <span className="hidden sm:inline text-xs tracking-widest uppercase">Close</span>
        </button>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-[1000px] mx-auto px-6 md:px-10 py-8">

          {/* Popular searches */}
          {showPopular && (
            <div>
              <h3 className="text-[10px] tracking-luxury uppercase text-muted-foreground mb-4">
                Popular searches
              </h3>
              <div className="flex flex-wrap gap-2">
                {POPULAR.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="border border-border px-4 py-1.5 text-sm hover:bg-secondary transition-colors"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* No results */}
          {showResults && !isFetching && !hasResults && (
            <div className="text-center py-16">
              <p className="text-sm text-muted-foreground">
                No results for <span className="font-medium text-foreground">&ldquo;{query}&rdquo;</span>
              </p>
              <p className="text-xs text-muted-foreground mt-2">
                Try a different search term or browse our{" "}
                <button
                  type="button"
                  onClick={onClose}
                  className="underline hover:opacity-70"
                >
                  collections
                </button>
                .
              </p>
            </div>
          )}

          {/* Results */}
          {showResults && hasResults && (
            <div>
              <h3 className="text-[10px] tracking-luxury uppercase text-muted-foreground mb-6">
                {results.length} result{results.length !== 1 ? "s" : ""} for{" "}
                <span className="text-foreground">&ldquo;{query}&rdquo;</span>
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6">
                {results.map((product) => (
                  <Link
                    key={product.id}
                    to={`/product/${product.id}`}
                    onClick={onClose}
                    className="group block"
                  >
                    <div className="aspect-[3/4] overflow-hidden bg-secondary mb-3">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          const el = e.currentTarget as HTMLImageElement;
                          el.style.background = FALLBACK;
                          el.src = "";
                        }}
                      />
                    </div>
                    <p className="text-[10px] tracking-widest uppercase text-muted-foreground mb-1">
                      {product.subcategory}
                    </p>
                    <h4 className="font-heading text-sm leading-snug mb-1 group-hover:opacity-70 transition-opacity">
                      {product.name}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {formatPrice(product.price, product.currency)}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
