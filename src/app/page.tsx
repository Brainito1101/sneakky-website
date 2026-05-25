import Hero from "@/components/sections/home/Hero";
import TrustBar from "@/components/sections/home/TrustBar";
import HowItWorks from "@/components/sections/home/HowItWorks";
import BeforeAfter from "@/components/sections/home/BeforeAfter";
import ServicesSection from "@/components/sections/home/ServicesSection";
import LocationsPreview from "@/components/sections/home/LocationsPreview";
import Pricing from "@/components/sections/home/Pricing";
import Reviews from "@/components/sections/home/Reviews";
import FAQ from "@/components/sections/home/FAQ";
import FinalCTA from "@/components/sections/home/FinalCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <HowItWorks />
      <BeforeAfter />
      <ServicesSection />
      <LocationsPreview />
      <Pricing />
      <Reviews />
      <FAQ />
      <FinalCTA />
    </>
  );
}
