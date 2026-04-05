import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import CategoryGrid from "@/components/CategoryGrid";
import MenHeroSection from "@/components/MenHeroSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <CategoryGrid />
        <MenHeroSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
