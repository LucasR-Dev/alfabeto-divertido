import HeroSection from "@/components/HeroSection";
import ProductPreviewSection from "@/components/ProductPreviewSection";
import BenefitsSection from "@/components/BenefitsSection";
import PriceSection from "@/components/PriceSection";
import SupportSection from "@/components/SupportSection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <ProductPreviewSection />
      <BenefitsSection />
      <PriceSection />
      <SupportSection />
      <FAQSection />
      <Footer />
    </main>
  );
};

export default Index;
