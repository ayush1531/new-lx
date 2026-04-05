import { useState } from "react";
import { Search, Heart, User, Menu, X, ChevronRight } from "lucide-react";

const menuData: Record<string, { subcategories?: Record<string, string[]>; links?: string[] }> = {
  "Gifts and Personalisation": {
    links: ["Gifts for Her", "Gifts for Him", "Gifts for Home", "Gifts for Babies", "Gifts for Pets and Their Companions", "All Gifts", "Personalisation"],
  },
  "New": {
    links: ["New for Women", "New for Men", "Latest Collections"],
  },
  "Bags and Wallets": {
    subcategories: {
      "Women Bags": [],
      "Men Bags": [],
      "Women Small Leather Goods": ["All Wallets", "Compact & Long Wallets", "Card Holders & Key Holders"],
      "Men Small Leather Goods": [],
      "Personalisation": [],
    },
  },
  "Women": {
    subcategories: {
      "Ready to Wear": ["Dresses", "Tops", "Skirts", "Jackets & Coats"],
      "Shoes": ["Sneakers", "Boots", "Sandals", "Pumps"],
      "Accessories": ["Belts", "Scarves", "Sunglasses", "Hats"],
    },
  },
  "Men": {
    subcategories: {
      "Ready to Wear": ["Shirts", "Trousers", "Jackets", "Knitwear"],
      "Shoes": ["Sneakers", "Loafers", "Boots", "Sandals"],
      "Accessories": ["Belts", "Ties", "Scarves", "Sunglasses"],
    },
  },
  "Perfumes": {
    links: ["Women's Fragrances", "Men's Fragrances", "Oud Fragrances", "Travel Sprays", "Candles"],
  },
  "Jewellery": {
    subcategories: {
      "Collections": ["Color Blossom", "Idylle Blossom", "Le Damier", "Empreinte", "LV Diamonds"],
      "Categories": [],
      "High Jewellery Collections": [],
    },
  },
  "Watches": {
    subcategories: {
      "All Watches": [],
      "Watches Collections": [],
      "High Watchmaking": ["Tambour", "Escale", "Monterey"],
      "Objects of Time": [],
      "Collaborations": [],
    },
  },
  "Trunks, Travel and Home": {
    links: ["Trunks", "Travel Accessories", "Home Collections", "Books & Stationery"],
  },
  "Services": {
    links: ["Repairs", "Personalisation", "Art of Gifting", "Find a Store"],
  },
  "The Maison NewLuxe": {
    links: ["Fashion Shows", "Arts & Culture", "La Maison", "Sustainability"],
  },
};

const mainCategories = Object.keys(menuData);

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [activeSubcategory, setActiveSubcategory] = useState<string | null>(null);

  const handleCategoryClick = (cat: string) => {
    setActiveCategory(activeCategory === cat ? null : cat);
    setActiveSubcategory(null);
  };

  const handleClose = () => {
    setMenuOpen(false);
    setActiveCategory(null);
    setActiveSubcategory(null);
  };

  const activeCatData = activeCategory ? menuData[activeCategory] : null;
  const subcategoryKeys = activeCatData?.subcategories ? Object.keys(activeCatData.subcategories) : [];
  const activeSubLinks = activeSubcategory && activeCatData?.subcategories
    ? activeCatData.subcategories[activeSubcategory]
    : [];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <nav className="flex items-center justify-between px-6 md:px-10 h-16">
        {/* Left */}
        <div className="flex items-center gap-6">
          <button onClick={() => (menuOpen ? handleClose() : setMenuOpen(true))} className="flex items-center gap-2 luxury-link">
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
            <span className="hidden md:inline">{menuOpen ? "Close" : "Menu"}</span>
          </button>
          <button className="flex items-center gap-2 luxury-link">
            <Search size={18} />
            <span className="hidden md:inline">Search</span>
          </button>
        </div>

        {/* Center - Brand */}
        <a href="/" className="absolute left-1/2 -translate-x-1/2">
          <h1 className="font-heading text-xl md:text-2xl font-semibold tracking-luxury uppercase">
            NewLuxe
          </h1>
        </a>

        {/* Right */}
        <div className="flex items-center gap-5">
          <span className="hidden lg:inline luxury-link cursor-pointer">Call Us</span>
          <Heart size={18} className="cursor-pointer hover:opacity-60 transition-opacity" />
          <User size={18} className="cursor-pointer hover:opacity-60 transition-opacity" />
        </div>
      </nav>

      {/* Mega Menu Overlay */}
      {menuOpen && (
        <>
          {/* Backdrop */}
          <div className="fixed inset-0 top-16 bg-foreground/40 z-40" onClick={handleClose} />

          {/* Menu Panel */}
          <div className="fixed top-16 left-0 bottom-0 z-50 flex animate-fade-in">
            {/* Column 1: Main categories */}
            <div className="w-[320px] md:w-[380px] bg-background border-r border-border flex flex-col">
              <div className="flex-1 overflow-y-auto py-6 px-8">
                <ul className="space-y-1">
                  {mainCategories.map((cat) => {
                    const hasChildren = menuData[cat].subcategories || menuData[cat].links;
                    const isActive = activeCategory === cat;
                    return (
                      <li key={cat}>
                        <button
                          onClick={() => handleCategoryClick(cat)}
                          className={`w-full flex items-center justify-between py-3 text-sm font-body transition-all hover:opacity-100 ${
                            isActive ? "font-semibold underline underline-offset-4 opacity-100" : "opacity-70"
                          }`}
                        >
                          <span>{cat}</span>
                          {hasChildren && <ChevronRight size={16} className={`transition-transform ${isActive ? "rotate-0" : ""}`} />}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Bottom info */}
              <div className="border-t border-border px-8 py-6">
                <p className="text-xs text-accent-foreground mb-1">Can we help you?</p>
                <p className="text-xs font-medium">+91 1800 103 9988</p>
                <div className="mt-4 space-y-2">
                  <a href="#" className="block text-xs text-accent-foreground hover:text-foreground transition-colors">Sustainability</a>
                  <a href="#" className="block text-xs text-accent-foreground hover:text-foreground transition-colors">Find a Store</a>
                  <a href="#" className="block text-xs text-accent-foreground hover:text-foreground transition-colors">India</a>
                </div>
              </div>
            </div>

            {/* Column 2: Subcategories or direct links */}
            {activeCategory && activeCatData && (
              <div className="w-[300px] md:w-[340px] bg-background border-r border-border overflow-y-auto py-6 px-8 animate-fade-in">
                {activeCatData.links && (
                  <ul className="space-y-1">
                    {activeCatData.links.map((link) => (
                      <li key={link}>
                        <a href="#" className="block py-2.5 text-sm font-body opacity-70 hover:opacity-100 transition-opacity">
                          {link}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
                {activeCatData.subcategories && (
                  <ul className="space-y-1">
                    {subcategoryKeys.map((sub) => {
                      const isActiveSub = activeSubcategory === sub;
                      const hasChildren = activeCatData.subcategories![sub].length > 0;
                      return (
                        <li key={sub}>
                          <button
                            onClick={() => setActiveSubcategory(isActiveSub ? null : sub)}
                            className={`w-full flex items-center justify-between py-2.5 text-sm font-body transition-all hover:opacity-100 ${
                              isActiveSub ? "font-semibold underline underline-offset-4 opacity-100" : "opacity-70"
                            }`}
                          >
                            <span>{sub}</span>
                            {hasChildren && <ChevronRight size={14} />}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            )}

            {/* Column 3: Sub-subcategory links */}
            {activeSubcategory && activeSubLinks && activeSubLinks.length > 0 && (
              <div className="w-[280px] bg-background border-r border-border overflow-y-auto py-6 px-8 animate-fade-in">
                <ul className="space-y-1">
                  {activeSubLinks.map((link) => (
                    <li key={link}>
                      <a href="#" className="block py-2.5 text-sm font-body opacity-70 hover:opacity-100 transition-opacity">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </>
      )}
    </header>
  );
};

export default Navbar;
