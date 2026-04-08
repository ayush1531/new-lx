import { useEffect } from "react";
import { Link } from "react-router-dom";
import { X, Plus, Minus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { formatPrice } from "@/data/products";

const FALLBACK = "linear-gradient(135deg,#e8e0d8 0%,#c8b89a 100%)";

export default function CartDrawer() {
  const { items, itemCount, subtotal, isOpen, closeCart, removeItem, updateQuantity } = useCart();

  // Lock body scroll while open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  if (!isOpen) return null;

  const currency = items[0]?.product.currency ?? "INR";

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-foreground/40 z-50 animate-fade-in"
        onClick={closeCart}
        aria-hidden
      />

      {/* Drawer */}
      <div
        className="fixed top-0 right-0 bottom-0 w-full max-w-[420px] bg-background z-50 flex flex-col shadow-2xl"
        style={{ animation: "slideInRight 0.3s ease-out" }}
        role="dialog"
        aria-label="Shopping bag"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-border flex-shrink-0">
          <div className="flex items-center gap-3">
            <ShoppingBag size={18} />
            <h2 className="font-heading text-lg">
              Shopping Bag
              {itemCount > 0 && (
                <span className="ml-2 text-xs text-muted-foreground font-normal">
                  ({itemCount} {itemCount === 1 ? "item" : "items"})
                </span>
              )}
            </h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            className="p-1 hover:opacity-60 transition-opacity"
            aria-label="Close shopping bag"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        {items.length === 0 ? (
          /* Empty state */
          <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
            <ShoppingBag size={40} className="text-muted-foreground/40 mb-4" />
            <h3 className="font-heading text-lg mb-2">Your bag is empty</h3>
            <p className="text-sm text-muted-foreground mb-8">
              Discover our latest collections and add your favourite pieces.
            </p>
            <button
              type="button"
              onClick={closeCart}
              className="border border-foreground px-8 py-3 text-xs tracking-luxury uppercase font-medium hover:bg-foreground hover:text-background transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            {/* Item list */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-6">
              {items.map(({ product, quantity, color }) => {
                const key = `${product.id}__${color}`;
                return (
                  <div key={key} className="flex gap-4">
                    {/* Thumbnail */}
                    <Link
                      to={`/product/${product.id}`}
                      onClick={closeCart}
                      className="flex-shrink-0 w-24 h-28 overflow-hidden bg-secondary block"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          (e.currentTarget as HTMLImageElement).style.background = FALLBACK;
                          (e.currentTarget as HTMLImageElement).src = "";
                        }}
                      />
                    </Link>

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start gap-2">
                        <div>
                          <Link
                            to={`/product/${product.id}`}
                            onClick={closeCart}
                            className="font-heading text-sm leading-snug hover:opacity-70 transition-opacity line-clamp-2"
                          >
                            {product.name}
                          </Link>
                          {color && (
                            <p className="text-[11px] text-muted-foreground mt-0.5 uppercase tracking-wide">
                              {color}
                            </p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(product.id, color)}
                          className="flex-shrink-0 text-muted-foreground hover:text-foreground transition-colors mt-0.5"
                          aria-label="Remove item"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>

                      <p className="text-sm mt-2 mb-3">
                        {formatPrice(product.price, product.currency)}
                      </p>

                      {/* Quantity controls */}
                      <div className="flex items-center border border-border w-fit">
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, color, quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center hover:bg-secondary transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="w-8 text-center text-sm font-medium">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, color, quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center hover:bg-secondary transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Footer */}
            <div className="flex-shrink-0 border-t border-border px-6 py-6 space-y-4 bg-background">
              {/* Subtotal */}
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium tracking-wide">Subtotal</span>
                <span className="font-heading text-lg">
                  {formatPrice(subtotal, currency)}
                </span>
              </div>
              <p className="text-[11px] text-muted-foreground">
                Shipping and taxes calculated at checkout.
              </p>

              {/* Checkout CTA */}
              <Link
                to="/checkout"
                onClick={closeCart}
                className="block w-full bg-foreground text-background text-center py-4 text-xs tracking-luxury uppercase font-medium hover:opacity-90 transition-opacity"
              >
                Proceed to Checkout
              </Link>

              <button
                type="button"
                onClick={closeCart}
                className="block w-full border border-border text-center py-3.5 text-xs tracking-luxury uppercase font-medium hover:bg-secondary transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}
