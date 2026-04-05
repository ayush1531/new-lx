import catHandbags from "@/assets/cat-handbags.jpg";
import catWallets from "@/assets/cat-wallets.jpg";
import catAccessories from "@/assets/cat-accessories.jpg";
import catPerfumes from "@/assets/cat-perfumes.jpg";
import catMenBags from "@/assets/cat-men-bags.jpg";
import catShoes from "@/assets/cat-shoes.jpg";

const categories = [
  { name: "Women's Handbags", image: catHandbags },
  { name: "Wallets & Small Leather Goods", image: catWallets },
  { name: "Women's Accessories", image: catAccessories },
  { name: "Perfumes", image: catPerfumes },
  { name: "Men's Bags", image: catMenBags },
  { name: "Women's Shoes", image: catShoes },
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
