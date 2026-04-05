import { useState } from "react";
import { Search, Heart, User, Menu, X } from "lucide-react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <nav className="flex items-center justify-between px-6 md:px-10 h-16">
        {/* Left */}
        <div className="flex items-center gap-6">
          <button onClick={() => setMenuOpen(!menuOpen)} className="flex items-center gap-2 luxury-link">
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
            <span className="hidden md:inline">Menu</span>
          </button>
          <button className="flex items-center gap-2 luxury-link">
            <Search size={18} />
            <span className="hidden md:inline">Search</span>
          </button>
        </div>

        {/* Center - Brand */}
        <a href="/" className="absolute left-1/2 -translate-x-1/2">
          <h1 className="font-heading text-xl md:text-2xl font-semibold tracking-luxury uppercase">
            Louis Vuitton
          </h1>
        </a>

        {/* Right */}
        <div className="flex items-center gap-5">
          <span className="hidden lg:inline luxury-link cursor-pointer">Call Us</span>
          <Heart size={18} className="cursor-pointer hover:opacity-60 transition-opacity" />
          <User size={18} className="cursor-pointer hover:opacity-60 transition-opacity" />
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {menuOpen && (
        <div className="absolute top-16 left-0 right-0 bg-background border-b border-border p-8 animate-fade-in">
          <div className="flex flex-col gap-4">
            {["Women", "Men", "Art of Living", "World of LV", "Fragrance"].map((item) => (
              <a key={item} href="#" className="luxury-link text-sm py-2">{item}</a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
