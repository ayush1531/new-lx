import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search, Heart, User, Menu, X, LogOut, ShoppingBag } from "lucide-react";
import MegaMenu from "./MegaMenu";
import LoginPanel from "./LoginPanel";
import SearchOverlay from "./SearchOverlay";
import CartDrawer from "./CartDrawer";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/contexts/CartContext";
import { toast } from "sonner";

const Navbar = () => {
  const [menuOpen,   setMenuOpen]   = useState(false);
  const [loginOpen,  setLoginOpen]  = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();

  const { user, signOut, ready } = useAuth();
  const { itemCount, toggleCart } = useCart();

  // Open login panel from ?login=1
  useEffect(() => {
    if (searchParams.get("login") === "1") {
      setLoginOpen(true);
      const next = new URLSearchParams(searchParams);
      next.delete("login");
      setSearchParams(next, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  const onSignOut = async () => {
    await signOut();
    toast.success("Signed out.");
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border">
        <nav className="flex items-center justify-between px-6 md:px-10 h-16">

          {/* Left */}
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => (menuOpen ? setMenuOpen(false) : setMenuOpen(true))}
              className="flex items-center gap-2 luxury-link"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
              <span className="hidden md:inline text-xs tracking-widest uppercase">
                {menuOpen ? "Close" : "Menu"}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="flex items-center gap-2 luxury-link"
              aria-label="Open search"
            >
              <Search size={18} />
              <span className="hidden md:inline text-xs tracking-widest uppercase">Search</span>
            </button>
          </div>

          {/* Centre logo */}
          <Link to="/" className="absolute left-1/2 -translate-x-1/2">
            <h1 className="font-heading text-xl md:text-2xl font-semibold tracking-luxury uppercase">
              NewLuxe
            </h1>
          </Link>

          {/* Right */}
          <div className="flex items-center gap-5">
            <span className="hidden lg:inline luxury-link cursor-pointer text-xs tracking-widest uppercase">
              Call Us
            </span>

            <button
              type="button"
              className="hover:opacity-60 transition-opacity"
              aria-label="Wishlist"
            >
              <Heart size={18} />
            </button>

            {/* Cart icon with badge */}
            <button
              type="button"
              onClick={toggleCart}
              className="relative hover:opacity-60 transition-opacity"
              aria-label={`Shopping bag${itemCount > 0 ? `, ${itemCount} item${itemCount > 1 ? "s" : ""}` : ""}`}
            >
              <ShoppingBag size={18} />
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 min-w-[17px] h-[17px] rounded-full bg-foreground text-background text-[10px] font-bold flex items-center justify-center px-0.5 leading-none">
                  {itemCount > 99 ? "99+" : itemCount}
                </span>
              )}
            </button>

            {/* Auth */}
            {ready && user ? (
              <div className="flex items-center gap-3">
                <span
                  className="hidden sm:inline text-xs text-muted-foreground max-w-[130px] truncate"
                  title={user.email ?? ""}
                >
                  {(user.metadata?.first_name as string) || user.email}
                </span>
                <button
                  type="button"
                  onClick={onSignOut}
                  className="hover:opacity-60 transition-opacity"
                  title="Sign out"
                  aria-label="Sign out"
                >
                  <LogOut size={18} />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setLoginOpen(true)}
                className="hover:opacity-60 transition-opacity"
                aria-label="Sign in"
              >
                <User size={18} />
              </button>
            )}
          </div>
        </nav>
      </header>

      {/* Mega menu */}
      {menuOpen && <MegaMenu onClose={() => setMenuOpen(false)} />}

      {/* Login panel */}
      {loginOpen && <LoginPanel onClose={() => setLoginOpen(false)} />}

      {/* Search overlay */}
      {searchOpen && <SearchOverlay onClose={() => setSearchOpen(false)} />}

      {/* Cart drawer */}
      <CartDrawer />
    </>
  );
};

export default Navbar;
