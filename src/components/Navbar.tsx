import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search, Heart, User, Menu, X, LogOut } from "lucide-react";
import MegaMenu from "./MegaMenu";
import LoginPanel from "./LoginPanel";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();
  const { user, signOut, ready } = useAuth();

  const handleClose = () => {
    setMenuOpen(false);
  };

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
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <nav className="flex items-center justify-between px-6 md:px-10 h-16">
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => (menuOpen ? handleClose() : setMenuOpen(true))}
              className="flex items-center gap-2 luxury-link"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
              <span className="hidden md:inline">{menuOpen ? "Close" : "Menu"}</span>
            </button>
            <button type="button" className="flex items-center gap-2 luxury-link">
              <Search size={18} />
              <span className="hidden md:inline">Search</span>
            </button>
          </div>

          <Link to="/" className="absolute left-1/2 -translate-x-1/2">
            <h1 className="font-heading text-xl md:text-2xl font-semibold tracking-luxury uppercase">NewLuxe</h1>
          </Link>

          <div className="flex items-center gap-5">
            <span className="hidden lg:inline luxury-link cursor-pointer">Call Us</span>
            <Heart size={18} className="cursor-pointer hover:opacity-60 transition-opacity" aria-hidden />
            {ready && user ? (
              <div className="flex items-center gap-3">
                <span className="hidden sm:inline text-xs text-muted-foreground max-w-[140px] truncate" title={user.email ?? ""}>
                  {user.email}
                </span>
                <button
                  type="button"
                  onClick={onSignOut}
                  className="hover:opacity-60 transition-opacity flex items-center gap-1"
                  title="Sign out"
                >
                  <LogOut size={18} />
                </button>
              </div>
            ) : (
              <button type="button" onClick={() => setLoginOpen(true)} className="hover:opacity-60 transition-opacity" aria-label="Sign in">
                <User size={18} />
              </button>
            )}
          </div>
        </nav>
      </header>

      {menuOpen && <MegaMenu onClose={handleClose} />}

      {loginOpen && <LoginPanel onClose={() => setLoginOpen(false)} />}
    </>
  );
};

export default Navbar;
