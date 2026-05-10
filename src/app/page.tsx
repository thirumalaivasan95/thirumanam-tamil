import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/landing/HeroSection";
import { StatsSection } from "@/components/landing/StatsSection";
import { FeaturedProfilesSection } from "@/components/landing/FeaturedProfilesSection";
import { HowItWorksSection } from "@/components/landing/HowItWorksSection";
import { CommunitySection } from "@/components/landing/CommunitySection";
import { FeaturesSection } from "@/components/landing/FeaturesSection";
import { SuccessStoriesSection } from "@/components/landing/SuccessStoriesSection";
import { CTASection } from "@/components/landing/CTASection";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between w-full">
      <Navbar transparent />
      
      <HeroSection />
      <StatsSection />
      <FeaturedProfilesSection />
      <HowItWorksSection />
      <CommunitySection />
      <FeaturesSection />
      <SuccessStoriesSection />
      <CTASection />
      
      <Footer />
    </main>
  );
}
