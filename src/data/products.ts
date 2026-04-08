const U = (id: string, w = 800) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export interface Product {
  id: string;
  name: string;
  category: string;
  categorySlug: string;
  subcategory: string;
  price: number;
  currency: string;
  image: string;
  hoverImage: string;
  images: string[];
  description: string;
  details: string[];
  colors: string[];
  isNew?: boolean;
  isFeatured?: boolean;
}

export interface CategoryInfo {
  name: string;
  slug: string;
  image: string;
  count: number;
}

export const products: Product[] = [
  // Women's Handbags
  {
    id: "wh-001",
    name: "Petite Malle",
    category: "Women's Handbags",
    categorySlug: "womens-handbags",
    subcategory: "Mini Bags",
    price: 395000,
    currency: "INR",
    image: U("1548036328-c9fa89d128fa"),
    hoverImage: U("1584917865442-de89df76afd3"),
    images: [U("1548036328-c9fa89d128fa", 1200), U("1584917865442-de89df76afd3", 1200)],
    description:
      "An iconic hard-sided bag inspired by the Maison's heritage of trunk-making. Crafted from premium calfskin leather with polished brass hardware.",
    details: [
      "Calfskin leather",
      "Gold-tone brass hardware",
      "Removable leather strap",
      "Interior flat pocket",
      "Magnetic closure",
    ],
    colors: ["Black", "Cognac", "Cream"],
    isNew: true,
  },
  {
    id: "wh-002",
    name: "Grand Sac Tote",
    category: "Women's Handbags",
    categorySlug: "womens-handbags",
    subcategory: "Tote Bags",
    price: 285000,
    currency: "INR",
    image: U("1590874103328-eac38a683ce7"),
    hoverImage: U("1548036328-c9fa89d128fa"),
    images: [U("1590874103328-eac38a683ce7", 1200), U("1548036328-c9fa89d128fa", 1200)],
    description:
      "A spacious tote crafted from supple leather, perfect for everyday elegance.",
    details: [
      "Smooth calfskin",
      "Interior zip pocket",
      "D-ring for bag charm",
      "Canvas lining",
    ],
    colors: ["Ivory", "Camel", "Black"],
    isFeatured: true,
  },
  {
    id: "wh-003",
    name: "Pochette Étoile",
    category: "Women's Handbags",
    categorySlug: "womens-handbags",
    subcategory: "Shoulder Bags",
    price: 225000,
    currency: "INR",
    image: U("1584917865442-de89df76afd3"),
    hoverImage: U("1590874103328-eac38a683ce7"),
    images: [U("1584917865442-de89df76afd3", 1200)],
    description:
      "A refined shoulder bag that embodies effortless sophistication.",
    details: [
      "Grained leather",
      "Adjustable strap",
      "Gold hardware",
      "Two-way zipper",
    ],
    colors: ["Rose", "Bordeaux", "Navy"],
  },
  {
    id: "wh-004",
    name: "Clutch Soirée",
    category: "Women's Handbags",
    categorySlug: "womens-handbags",
    subcategory: "Evening Bags",
    price: 175000,
    currency: "INR",
    image: U("1562259949-e8e7290083f6"),
    hoverImage: U("1584917865442-de89df76afd3"),
    images: [U("1562259949-e8e7290083f6", 1200)],
    description:
      "An exquisite evening clutch for the most refined occasions.",
    details: [
      "Patent leather",
      "Crystal clasp",
      "Silk lining",
      "Optional chain strap",
    ],
    colors: ["Gold", "Silver", "Black"],
    isNew: true,
  },
  // Wallets & Small Leather Goods
  {
    id: "wlg-001",
    name: "Zippy Wallet",
    category: "Wallets & Small Leather Goods",
    categorySlug: "wallets-small-leather-goods",
    subcategory: "Long Wallets",
    price: 85000,
    currency: "INR",
    image: U("1627128424750-84267f9fdc2c"),
    hoverImage: U("1548036328-c9fa89d128fa"),
    images: [U("1627128424750-84267f9fdc2c", 1200)],
    description:
      "The classic long wallet with a zip-around closure and generous card storage.",
    details: [
      "Calfskin leather",
      "Zip-around closure",
      "12 card slots",
      "Bill compartment",
    ],
    colors: ["Black", "Tan", "Burgundy"],
  },
  {
    id: "wlg-002",
    name: "Slim Card Holder",
    category: "Wallets & Small Leather Goods",
    categorySlug: "wallets-small-leather-goods",
    subcategory: "Card Holders",
    price: 45000,
    currency: "INR",
    image: U("1523170335-f4cc34f5bc12"),
    hoverImage: U("1627128424750-84267f9fdc2c"),
    images: [U("1523170335-f4cc34f5bc12", 1200)],
    description:
      "A sleek card holder for the minimalist who values quality.",
    details: ["Epi leather", "6 card slots", "Bill slot", "Slim profile"],
    colors: ["Black", "Navy", "Forest Green"],
    isNew: true,
  },
  {
    id: "wlg-003",
    name: "Compact Wallet",
    category: "Wallets & Small Leather Goods",
    categorySlug: "wallets-small-leather-goods",
    subcategory: "Compact Wallets",
    price: 62000,
    currency: "INR",
    image: U("1548036328-c9fa89d128fa"),
    hoverImage: U("1523170335-f4cc34f5bc12"),
    images: [U("1548036328-c9fa89d128fa", 1200)],
    description:
      "A compact bi-fold wallet with elegant organization.",
    details: [
      "Full-grain leather",
      "8 card slots",
      "Coin pouch",
      "Bill compartments",
    ],
    colors: ["Brown", "Black", "Cognac"],
  },
  // Women's Accessories
  {
    id: "wa-001",
    name: "Silk Carré Scarf",
    category: "Women's Accessories",
    categorySlug: "womens-accessories",
    subcategory: "Scarves",
    price: 55000,
    currency: "INR",
    image: U("1601924582970-9238bcb495d9"),
    hoverImage: U("1594633313593-bab3825d0987"),
    images: [U("1601924582970-9238bcb495d9", 1200)],
    description:
      "A luxurious silk scarf featuring an exclusive print from our archives.",
    details: [
      "100% silk twill",
      "Hand-rolled edges",
      "90 × 90 cm",
      "Dry clean only",
    ],
    colors: ["Ivory / Gold", "Black / White", "Blue / Red"],
    isFeatured: true,
  },
  {
    id: "wa-002",
    name: "Aviator Sunglasses",
    category: "Women's Accessories",
    categorySlug: "womens-accessories",
    subcategory: "Sunglasses",
    price: 38000,
    currency: "INR",
    image: U("1511499767150-a48a237f0083"),
    hoverImage: U("1601924582970-9238bcb495d9"),
    images: [U("1511499767150-a48a237f0083", 1200)],
    description:
      "Timeless aviator frames with premium UV-protective lenses.",
    details: [
      "Metal frame",
      "UV400 polarised lenses",
      "Hard case included",
      "Adjustable nose pads",
    ],
    colors: ["Gold / Brown", "Silver / Grey", "Black / Green"],
    isNew: true,
  },
  // Perfumes
  {
    id: "pf-001",
    name: "Rose Oud Absolu",
    category: "Perfumes",
    categorySlug: "perfumes",
    subcategory: "Women's Fragrances",
    price: 22000,
    currency: "INR",
    image: U("1541643600914-78b084683601"),
    hoverImage: U("1617093695189-7b3f54c0f574"),
    images: [U("1541643600914-78b084683601", 1200)],
    description:
      "A sensual and opulent fragrance blending Bulgarian rose with precious oud wood.",
    details: [
      "75 ml Eau de Parfum",
      "Top notes: Rose, Bergamot",
      "Heart: Oud, Amber",
      "Base: Sandalwood, Musk",
    ],
    colors: [],
    isNew: true,
  },
  {
    id: "pf-002",
    name: "Vétiver Noir",
    category: "Perfumes",
    categorySlug: "perfumes",
    subcategory: "Men's Fragrances",
    price: 18000,
    currency: "INR",
    image: U("1617093695189-7b3f54c0f574"),
    hoverImage: U("1541643600914-78b084683601"),
    images: [U("1617093695189-7b3f54c0f574", 1200)],
    description:
      "A sophisticated masculine fragrance with deep smoky vetiver notes.",
    details: [
      "100 ml Eau de Toilette",
      "Top notes: Bergamot, Pepper",
      "Heart: Vétiver, Cedarwood",
      "Base: Leather, Amber",
    ],
    colors: [],
  },
  // Men's Bags
  {
    id: "mb-001",
    name: "Briefcase Héritage",
    category: "Men's Bags",
    categorySlug: "mens-bags",
    subcategory: "Briefcases",
    price: 325000,
    currency: "INR",
    image: U("1553062407-98eeb64c6a62"),
    hoverImage: U("1575032617751-6ddec2089882"),
    images: [U("1553062407-98eeb64c6a62", 1200), U("1575032617751-6ddec2089882", 1200)],
    description:
      "An elegant briefcase combining sophistication with practicality.",
    details: [
      "Full-grain leather",
      "Laptop sleeve (up to 15\")",
      "Multiple organiser pockets",
      "Aged brass hardware",
    ],
    colors: ["Dark Brown", "Black", "Cognac"],
    isFeatured: true,
  },
  {
    id: "mb-002",
    name: "Messenger Bag",
    category: "Men's Bags",
    categorySlug: "mens-bags",
    subcategory: "Shoulder Bags",
    price: 195000,
    currency: "INR",
    image: U("1575032617751-6ddec2089882"),
    hoverImage: U("1553062407-98eeb64c6a62"),
    images: [U("1575032617751-6ddec2089882", 1200)],
    description:
      "A versatile messenger bag for the modern gentleman on the move.",
    details: [
      "Canvas with leather trim",
      "Adjustable strap",
      "Magnetic closure",
      "Padded compartment",
    ],
    colors: ["Brown / Tan", "Navy / Black"],
    isNew: true,
  },
  // Women's Shoes
  {
    id: "ws-001",
    name: "Archlight Pump",
    category: "Women's Shoes",
    categorySlug: "womens-shoes",
    subcategory: "Pumps",
    price: 115000,
    currency: "INR",
    image: U("1543163521-1bf539c55dd2"),
    hoverImage: U("1491553895911-0055eca6402d"),
    images: [U("1543163521-1bf539c55dd2", 1200)],
    description:
      "A sculptural heel that pushes the boundaries of luxury footwear design.",
    details: [
      "Calfskin upper",
      "Leather sole",
      "9 cm heel",
      "Padded insole",
    ],
    colors: ["Black", "Nude", "White"],
    isNew: true,
  },
  {
    id: "ws-002",
    name: "Open-Toe Mule",
    category: "Women's Shoes",
    categorySlug: "womens-shoes",
    subcategory: "Sandals",
    price: 89000,
    currency: "INR",
    image: U("1491553895911-0055eca6402d"),
    hoverImage: U("1543163521-1bf539c55dd2"),
    images: [U("1491553895911-0055eca6402d", 1200)],
    description:
      "Effortless elegance in a sleek open-toe mule with a kitten heel.",
    details: [
      "Patent leather upper",
      "7 cm heel",
      "Leather lining",
      "Antique gold hardware",
    ],
    colors: ["Blush", "Black Patent", "Cream"],
    isFeatured: true,
  },
];

export const categories: CategoryInfo[] = [
  {
    name: "Women's Handbags",
    slug: "womens-handbags",
    image: U("1548036328-c9fa89d128fa"),
    count: products.filter((p) => p.categorySlug === "womens-handbags").length,
  },
  {
    name: "Wallets & Small Leather Goods",
    slug: "wallets-small-leather-goods",
    image: U("1627128424750-84267f9fdc2c"),
    count: products.filter((p) => p.categorySlug === "wallets-small-leather-goods").length,
  },
  {
    name: "Women's Accessories",
    slug: "womens-accessories",
    image: U("1511499767150-a48a237f0083"),
    count: products.filter((p) => p.categorySlug === "womens-accessories").length,
  },
  {
    name: "Perfumes",
    slug: "perfumes",
    image: U("1541643600914-78b084683601"),
    count: products.filter((p) => p.categorySlug === "perfumes").length,
  },
  {
    name: "Men's Bags",
    slug: "mens-bags",
    image: U("1553062407-98eeb64c6a62"),
    count: products.filter((p) => p.categorySlug === "mens-bags").length,
  },
  {
    name: "Women's Shoes",
    slug: "womens-shoes",
    image: U("1543163521-1bf539c55dd2"),
    count: products.filter((p) => p.categorySlug === "womens-shoes").length,
  },
];

export function getProductsByCategory(slug: string): Product[] {
  return products.filter((p) => p.categorySlug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getCategoryBySlug(slug: string): CategoryInfo | undefined {
  return categories.find((c) => c.slug === slug);
}

export function formatPrice(price: number, currency: string): string {
  if (currency === "INR") {
    return `₹${price.toLocaleString("en-IN")}`;
  }
  return `$${price.toLocaleString()}`;
}
