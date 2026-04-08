import { useState } from "react";
import { ChevronRight, X } from "lucide-react";
import { Link } from "react-router-dom";

/* ─── Types ──────────────────────────────────────────────── */

interface EditorialItem {
  name: string;
  image: string;
  href: string;
  featured?: boolean; // first/hero image — renders full-width
}

interface SubItem {
  name: string;
  href: string;
  image?: string;
}

interface SubCategory {
  name: string;
  href?: string;
  /** Shown when this sub has editorial items (arrow + image panel) */
  editorialItems?: EditorialItem[];
  /** Shown when this sub has product tiles */
  items?: SubItem[];
}

interface CategoryEntry {
  subcategories?: SubCategory[];
  links?: { name: string; href: string }[];
}

/* ─── Image helper ───────────────────────────────────────── */

const U = (id: string, w = 480) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

/* ─── Menu data ──────────────────────────────────────────── */

const menuData: Record<string, CategoryEntry> = {
  "Gifts and Personalisation": {
    links: [
      { name: "Gifts for Her", href: "/category/womens-handbags" },
      { name: "Gifts for Him", href: "/category/mens-bags" },
      { name: "Gifts for Home", href: "#" },
      { name: "Gifts for Babies", href: "#" },
      { name: "Gifts for Pets and Their Companions", href: "#" },
      { name: "All Gifts", href: "#" },
      { name: "Personalisation", href: "#" },
    ],
  },

  New: {
    subcategories: [
      {
        name: "For Women",
        href: "/category/womens-handbags",
        editorialItems: [
          {
            name: "The Latest",
            href: "/category/womens-handbags",
            image: U("1469334031218-e382a71b716b", 800),
            featured: true,
          },
          {
            name: "Spring 2026",
            href: "/category/womens-handbags",
            image: U("1548036328-c9fa89d128fa"),
          },
          {
            name: "Spring–Summer 2026 Show",
            href: "/category/womens-handbags",
            image: U("1584917865442-de89df76afd3"),
          },
          {
            name: "New Arrivals",
            href: "/category/womens-handbags",
            image: U("1590874103328-eac38a683ce7"),
          },
          {
            name: "Exclusive Editions",
            href: "/category/womens-handbags",
            image: U("1601924582970-9238bcb495d9"),
          },
          {
            name: "New Shoes",
            href: "/category/womens-shoes",
            image: U("1543163521-1bf539c55dd2"),
          },
        ],
      },
      {
        name: "For Men",
        href: "/category/mens-bags",
        editorialItems: [
          {
            name: "The Latest",
            href: "/category/mens-bags",
            image: U("1617137968427-85924c2a5054", 800),
            featured: true,
          },
          {
            name: "Spring 2026",
            href: "/category/mens-bags",
            image: U("1553062407-98eeb64c6a62"),
          },
          {
            name: "Spring–Summer 2026 Show",
            href: "/category/mens-bags",
            image: U("1575032617751-6ddec2089882"),
          },
          {
            name: "Trunk Edition",
            href: "/category/mens-bags",
            image: U("1491553895911-0055eca6402d"),
          },
          {
            name: "Pre-Collection 2026",
            href: "/category/mens-bags",
            image: U("1617093695189-7b3f54c0f574"),
          },
          {
            name: "New Formal",
            href: "/category/mens-bags",
            image: U("1541643600914-78b084683601"),
          },
        ],
      },
      {
        name: "For Pets",
        href: "#",
        editorialItems: [
          {
            name: "The Latest",
            href: "#",
            image: U("1548199973-03664775a973", 800),
            featured: true,
          },
          {
            name: "Accessories",
            href: "#",
            image: U("1560807707-8cc77767d783"),
          },
          {
            name: "Carriers",
            href: "#",
            image: U("1587300003388-59208cc962cb"),
          },
        ],
      },
    ],
  },

  "Bags and Wallets": {
    subcategories: [
      {
        name: "Women Bags",
        href: "/category/womens-handbags",
        editorialItems: [
          {
            name: "All Women Bags",
            href: "/category/womens-handbags",
            image: U("1548036328-c9fa89d128fa", 800),
            featured: true,
          },
          {
            name: "Mini Bags",
            href: "/category/womens-handbags",
            image: U("1562259949-e8e7290083f6"),
          },
          {
            name: "Tote Bags",
            href: "/category/womens-handbags",
            image: U("1590874103328-eac38a683ce7"),
          },
          {
            name: "Shoulder Bags",
            href: "/category/womens-handbags",
            image: U("1584917865442-de89df76afd3"),
          },
          {
            name: "Evening Bags",
            href: "/category/womens-handbags",
            image: U("1601924582970-9238bcb495d9"),
          },
        ],
      },
      {
        name: "Men Bags",
        href: "/category/mens-bags",
        editorialItems: [
          {
            name: "All Men Bags",
            href: "/category/mens-bags",
            image: U("1553062407-98eeb64c6a62", 800),
            featured: true,
          },
          {
            name: "Briefcases",
            href: "/category/mens-bags",
            image: U("1575032617751-6ddec2089882"),
          },
          {
            name: "Messenger Bags",
            href: "/category/mens-bags",
            image: U("1617137968427-85924c2a5054"),
          },
        ],
      },
      {
        name: "Wallets & Small Leather Goods",
        href: "/category/wallets-small-leather-goods",
        editorialItems: [
          {
            name: "All Wallets",
            href: "/category/wallets-small-leather-goods",
            image: U("1627128424750-84267f9fdc2c", 800),
            featured: true,
          },
          {
            name: "Compact Wallets",
            href: "/category/wallets-small-leather-goods",
            image: U("1523170335-f4cc34f5bc12"),
          },
          {
            name: "Card Holders",
            href: "/category/wallets-small-leather-goods",
            image: U("1548036328-c9fa89d128fa"),
          },
          {
            name: "Long Wallets",
            href: "/category/wallets-small-leather-goods",
            image: U("1562259949-e8e7290083f6"),
          },
        ],
      },
      { name: "Personalisation", href: "#" },
    ],
  },

  Women: {
    subcategories: [
      {
        name: "Ready to Wear",
        href: "#",
        editorialItems: [
          {
            name: "New Collection",
            href: "#",
            image: U("1469334031218-e382a71b716b", 800),
            featured: true,
          },
          { name: "Dresses", href: "#", image: U("1594633313593-bab3825d0987") },
          { name: "Tops", href: "#", image: U("1601924582970-9238bcb495d9") },
          { name: "Jackets & Coats", href: "#", image: U("1548036328-c9fa89d128fa") },
        ],
      },
      {
        name: "Shoes",
        href: "/category/womens-shoes",
        editorialItems: [
          {
            name: "All Shoes",
            href: "/category/womens-shoes",
            image: U("1543163521-1bf539c55dd2", 800),
            featured: true,
          },
          {
            name: "Pumps",
            href: "/category/womens-shoes",
            image: U("1491553895911-0055eca6402d"),
          },
          {
            name: "Sandals",
            href: "/category/womens-shoes",
            image: U("1543163521-1bf539c55dd2"),
          },
        ],
      },
      {
        name: "Accessories",
        href: "/category/womens-accessories",
        editorialItems: [
          {
            name: "All Accessories",
            href: "/category/womens-accessories",
            image: U("1511499767150-a48a237f0083", 800),
            featured: true,
          },
          {
            name: "Scarves",
            href: "/category/womens-accessories",
            image: U("1601924582970-9238bcb495d9"),
          },
          {
            name: "Sunglasses",
            href: "/category/womens-accessories",
            image: U("1511499767150-a48a237f0083"),
          },
        ],
      },
    ],
  },

  Men: {
    subcategories: [
      {
        name: "Ready to Wear",
        href: "#",
        editorialItems: [
          {
            name: "New Collection",
            href: "#",
            image: U("1617137968427-85924c2a5054", 800),
            featured: true,
          },
          { name: "Shirts", href: "#", image: U("1553062407-98eeb64c6a62") },
          { name: "Jackets", href: "#", image: U("1617093695189-7b3f54c0f574") },
          { name: "Trousers", href: "#", image: U("1575032617751-6ddec2089882") },
        ],
      },
      {
        name: "Bags",
        href: "/category/mens-bags",
        editorialItems: [
          {
            name: "All Men Bags",
            href: "/category/mens-bags",
            image: U("1553062407-98eeb64c6a62", 800),
            featured: true,
          },
          {
            name: "Briefcases",
            href: "/category/mens-bags",
            image: U("1575032617751-6ddec2089882"),
          },
          {
            name: "Messenger Bags",
            href: "/category/mens-bags",
            image: U("1617137968427-85924c2a5054"),
          },
        ],
      },
      {
        name: "Accessories",
        href: "#",
        items: [
          { name: "Belts", href: "#" },
          { name: "Ties", href: "#" },
          { name: "Scarves", href: "#" },
          { name: "Sunglasses", href: "#" },
        ],
      },
    ],
  },

  Perfumes: {
    subcategories: [
      {
        name: "Women's Fragrances",
        href: "/category/perfumes",
        editorialItems: [
          {
            name: "Discover",
            href: "/category/perfumes",
            image: U("1541643600914-78b084683601", 800),
            featured: true,
          },
          {
            name: "New Scents",
            href: "/category/perfumes",
            image: U("1617093695189-7b3f54c0f574"),
          },
          {
            name: "Oud Collection",
            href: "/category/perfumes",
            image: U("1585386959836-66ac3f32efc0"),
          },
        ],
      },
      {
        name: "Men's Fragrances",
        href: "/category/perfumes",
        editorialItems: [
          {
            name: "Discover",
            href: "/category/perfumes",
            image: U("1617093695189-7b3f54c0f574", 800),
            featured: true,
          },
          {
            name: "Vétiver Collection",
            href: "/category/perfumes",
            image: U("1541643600914-78b084683601"),
          },
        ],
      },
      { name: "Travel Sprays", href: "/category/perfumes" },
      { name: "All Perfumes", href: "/category/perfumes" },
    ],
  },

  Jewellery: {
    subcategories: [
      {
        name: "Collections",
        href: "#",
        items: [
          { name: "Color Blossom", href: "#" },
          { name: "Idylle Blossom", href: "#" },
          { name: "Le Damier", href: "#" },
          { name: "Empreinte", href: "#" },
          { name: "LV Diamonds", href: "#" },
          { name: "All Collections", href: "#" },
        ],
      },
    ],
  },

  Watches: {
    subcategories: [
      {
        name: "All Watches",
        href: "#",
        items: [
          { name: "Watch Collections", href: "#" },
          { name: "High Watchmaking", href: "#" },
          { name: "Objects of Time", href: "#" },
          { name: "Collaborations", href: "#" },
        ],
      },
    ],
  },

  "Trunks, Travel and Home": {
    links: [
      { name: "Trunks", href: "#" },
      { name: "Travel Accessories", href: "#" },
      { name: "Home Collections", href: "#" },
      { name: "Books & Stationery", href: "#" },
    ],
  },

  Services: {
    links: [
      { name: "Repairs", href: "#" },
      { name: "Personalisation", href: "#" },
      { name: "Art of Gifting", href: "#" },
      { name: "Find a Store", href: "#" },
    ],
  },

  "The Maison NewLuxe": {
    links: [
      { name: "Fashion Shows", href: "#" },
      { name: "Arts & Culture", href: "#" },
      { name: "La Maison", href: "#" },
      { name: "Sustainability", href: "#" },
    ],
  },
};

const mainCategories = Object.keys(menuData);

/* ─── Editorial Panel ────────────────────────────────────── */

function EditorialPanel({
  items,
  onClose,
}: {
  items: EditorialItem[];
  onClose: () => void;
}) {
  const [featured, ...rest] = items;

  return (
    <div
      className="w-[400px] md:w-[520px] lg:w-[620px] bg-background overflow-y-auto border-l border-border shadow-xl flex-shrink-0"
      style={{ animation: "slideInLeft 0.18s ease-out forwards" }}
    >
      <div className="p-5 space-y-3">
        {/* Featured (hero) image */}
        {featured && (
          <Link
            to={featured.href}
            onClick={onClose}
            className="group block relative overflow-hidden"
          >
            <div className="aspect-[16/9] overflow-hidden bg-secondary">
              <img
                src={featured.image}
                alt={featured.name}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <p className="mt-2 text-xs text-center tracking-wide group-hover:opacity-60 transition-opacity">
              {featured.name}
            </p>
          </Link>
        )}

        {/* 2-column grid for remaining items */}
        {rest.length > 0 && (
          <div className="grid grid-cols-2 gap-3">
            {rest.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                onClick={onClose}
                className="group block"
              >
                <div className="aspect-[4/3] overflow-hidden bg-secondary">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <p className="mt-1.5 text-[11px] text-center tracking-wide group-hover:opacity-60 transition-opacity">
                  {item.name}
                </p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── Plain Tiles Panel (product images) ─────────────────── */

function TilesPanel({
  items,
  onClose,
}: {
  items: SubItem[];
  onClose: () => void;
}) {
  const withImages = items.filter((i) => i.image);
  const withoutImages = items.filter((i) => !i.image);

  return (
    <div
      className="w-[320px] md:w-[400px] bg-background overflow-y-auto border-l border-border shadow-xl flex-shrink-0"
      style={{ animation: "slideInLeft 0.18s ease-out forwards" }}
    >
      <div className="p-5 space-y-3">
        {withImages.length > 0 && (
          <div className="grid grid-cols-2 gap-3">
            {withImages.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                onClick={onClose}
                className="group block"
              >
                <div className="aspect-[4/3] overflow-hidden bg-secondary">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <p className="mt-1.5 text-[11px] text-center tracking-wide group-hover:opacity-60 transition-opacity">
                  {item.name}
                </p>
              </Link>
            ))}
          </div>
        )}
        {withoutImages.length > 0 && (
          <ul className={withImages.length > 0 ? "border-t border-border pt-3" : ""}>
            {withoutImages.map((item) => (
              <li key={item.name}>
                <Link
                  to={item.href}
                  onClick={onClose}
                  className="block py-2 text-sm opacity-60 hover:opacity-100 transition-opacity"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

/* ─── Mega Menu ──────────────────────────────────────────── */

interface MegaMenuProps {
  onClose: () => void;
}

export default function MegaMenu({ onClose }: MegaMenuProps) {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [activeSub, setActiveSub] = useState<string | null>(null);

  const handleCategoryClick = (cat: string) => {
    setActiveCategory((prev) => (prev === cat ? null : cat));
    setActiveSub(null);
  };

  const activeCatData = activeCategory ? menuData[activeCategory] : null;
  const subcategoryList = activeCatData?.subcategories ?? [];
  const activeSubData = activeSub
    ? subcategoryList.find((s) => s.name === activeSub)
    : null;

  const hasThirdPanel =
    activeSubData &&
    ((activeSubData.editorialItems?.length ?? 0) > 0 ||
      (activeSubData.items?.length ?? 0) > 0);

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 top-16 bg-foreground/40 z-40 animate-fade-in"
        onClick={onClose}
      />

      {/* Panel wrapper */}
      <div
        className="fixed top-16 left-0 bottom-0 z-50 flex"
        style={{ animation: "slideInLeft 0.25s ease-out forwards" }}
      >
        {/* ── Column 1: Main categories ── */}
        <div className="w-[260px] md:w-[300px] bg-background border-r border-border flex flex-col shadow-2xl flex-shrink-0">
          {/* Header */}
          <div className="flex items-center justify-between px-7 py-5 border-b border-border">
            <span className="font-heading text-sm tracking-luxury uppercase">Menu</span>
            <button
              type="button"
              onClick={onClose}
              className="hover:opacity-60 transition-opacity flex items-center gap-1.5 text-xs tracking-widest uppercase"
            >
              <X size={14} />
              <span className="hidden md:inline">Close</span>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto py-4 px-7">
            <ul>
              {mainCategories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <li key={cat}>
                    <button
                      type="button"
                      onClick={() => handleCategoryClick(cat)}
                      className={`w-full flex items-center justify-between py-2.5 text-sm transition-all hover:opacity-100 ${
                        isActive ? "font-semibold opacity-100" : "opacity-60"
                      }`}
                    >
                      <span
                        className={`transition-transform duration-200 ${
                          isActive ? "translate-x-1" : ""
                        }`}
                      >
                        {cat}
                      </span>
                      <ChevronRight
                        size={13}
                        className={`transition-transform duration-200 flex-shrink-0 ${
                          isActive ? "rotate-90 opacity-100" : "opacity-30"
                        }`}
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Bottom info */}
          <div className="border-t border-border px-7 py-5 flex-shrink-0">
            <p className="text-[10px] text-muted-foreground mb-0.5">Can we help you?</p>
            <p className="text-xs font-medium">+91 1800 103 9988</p>
            <div className="mt-3 flex gap-4">
              {["Sustainability", "Find a Store"].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="text-[10px] text-muted-foreground hover:text-foreground transition-colors"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* ── Column 2: Subcategories / direct links ── */}
        {activeCatData && (
          <div
            className="w-[240px] md:w-[280px] bg-background border-r border-border flex flex-col shadow-xl overflow-y-auto flex-shrink-0"
            style={{ animation: "slideInLeft 0.2s ease-out forwards" }}
          >
            <div className="py-5 px-6">
              {/* Direct links (no subcategories) */}
              {activeCatData.links && (
                <ul>
                  {activeCatData.links.map((link) => (
                    <li key={link.name}>
                      <Link
                        to={link.href}
                        onClick={onClose}
                        className="block py-2.5 text-sm opacity-60 hover:opacity-100 transition-opacity"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}

              {/* Subcategory list */}
              {activeCatData.subcategories && (
                <ul>
                  {activeCatData.subcategories.map((sub) => {
                    const isActiveSub = activeSub === sub.name;
                    const hasPanel =
                      (sub.editorialItems?.length ?? 0) > 0 ||
                      (sub.items?.length ?? 0) > 0;

                    return (
                      <li key={sub.name}>
                        <button
                          type="button"
                          onClick={() =>
                            setActiveSub(isActiveSub ? null : sub.name)
                          }
                          className={`w-full flex items-center justify-between py-2.5 text-sm transition-all hover:opacity-100 group ${
                            isActiveSub
                              ? "font-semibold opacity-100"
                              : "opacity-60"
                          }`}
                        >
                          <span
                            className={`transition-transform duration-150 ${
                              isActiveSub ? "translate-x-0.5" : ""
                            }`}
                          >
                            {sub.name}
                          </span>
                          {hasPanel && (
                            <ChevronRight
                              size={13}
                              className={`flex-shrink-0 transition-all duration-200 ${
                                isActiveSub
                                  ? "opacity-100 translate-x-0.5"
                                  : "opacity-30 group-hover:opacity-70"
                              }`}
                            />
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </div>
        )}

        {/* ── Column 3: Editorial image grid or product tiles ── */}
        {hasThirdPanel && activeSubData && (
          <>
            {activeSubData.editorialItems && activeSubData.editorialItems.length > 0 ? (
              <EditorialPanel
                items={activeSubData.editorialItems}
                onClose={onClose}
              />
            ) : activeSubData.items && activeSubData.items.length > 0 ? (
              <TilesPanel items={activeSubData.items} onClose={onClose} />
            ) : null}
          </>
        )}
      </div>
    </>
  );
}
