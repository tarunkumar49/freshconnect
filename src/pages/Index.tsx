import Hero from "@/components/Hero";
import UserTypeSelection from "@/components/UserTypeSelection";
import MarketplacePreview from "@/components/MarketplacePreview";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <UserTypeSelection />
      <MarketplacePreview />
      <Footer />
    </div>
  );
};

export default Index;
