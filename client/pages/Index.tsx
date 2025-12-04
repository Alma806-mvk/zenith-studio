import Header from "@/components/layout/Header";
import HeroSection from "@/components/landing/HeroSection";
import ProblemSolutionSection from "@/components/landing/ProblemSolutionSection";
import FeaturesSection from "@/components/landing/FeaturesSection";
import LiveDemoSection from "@/components/landing/LiveDemoSection";
import PricingSection from "@/components/landing/PricingSection";
import EnterpriseSection from "@/components/landing/EnterpriseSection";
import Footer from "@/components/landing/Footer";

export default function Index() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <Header />

      {/* Hero Section */}
      <HeroSection />
      
      {/* Problem/Solution Section */}
      <ProblemSolutionSection />
      
      {/* Features Section */}
      <FeaturesSection />
      
      {/* Live Demo Section */}
      <LiveDemoSection />
      
      {/* Pricing Section */}
      <PricingSection />
      
      {/* Enterprise Section */}
      <EnterpriseSection />
      
      {/* Footer */}
      <Footer />
    </div>
  );
}
