"use client";

import HeroSection from "@/components/landing/HeroSection";
import StatsSection from "@/components/landing/StatsSection";
import FeaturedProjects from "@/components/landing/FeaturedProjects";
import FeaturesSection from "@/components/landing/FeaturesSection";
import CTASection from "@/components/landing/CTASection";

export default function HomePage() {
  return (
    <div>
      <HeroSection />
      <StatsSection />
      <FeaturedProjects />
      <FeaturesSection />
      <CTASection />
    </div>
  );
}
