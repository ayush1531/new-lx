const categories = [
  {
    name: "Women's Handbags",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Wallets & Small Leather Goods",
    image: "https://images.unsplash.com/photo-1627128424750-84267f9fdc2c?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Women's Accessories",
    image: "https://images.unsplash.com/photo-1594633313593-bab3825d0987?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Perfumes",
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Men's Bags",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Women's Shoes",
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80",
  },
];

const CategoryGrid = () => {
  return (
    <section className="py-20 px-6 md:px-10">
      <h2 className="font-heading text-2xl md:text-3xl text-center mb-14">
        Explore a Selection of the Maison's Creations
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 max-w-[1400px] mx-auto">
        {categories.map((cat) => (
          <a
            key={cat.name}
            href="#"
            className="group relative overflow-hidden aspect-[4/5]"
          >
            <img
              src={cat.image}
              alt={cat.name}
              loading="lazy"
              width={800}
              height={1000}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-500" />
            <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-foreground/60 to-transparent">
              <span className="text-primary-foreground text-xs tracking-widest uppercase font-medium">
                {cat.name}
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default CategoryGrid;
