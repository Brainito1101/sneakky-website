import type { Metadata } from "next";
import LocationHero from "@/components/sections/location/LocationHero";
import TrustBar from "@/components/sections/home/TrustBar";
import HowItWorks from "@/components/sections/home/HowItWorks";
import BeforeAfter from "@/components/sections/home/BeforeAfter";
import ServicesSection from "@/components/sections/home/ServicesSection";
import LocationPricing from "@/components/sections/location/LocationPricing";
import Reviews from "@/components/sections/home/Reviews";
import FAQ from "@/components/sections/home/FAQ";
import LocationCTA from "@/components/sections/location/LocationCTA";

export const metadata: Metadata = {
  title: "Miami Sneaker Cleaning | sneakkyklean",
  description:
    "Premium sneaker cleaning in Miami, FL. Luxury care for your kicks — pickup, delivery, and the Klean Club membership.",
};

export default function MiamiPage() {
  return (
    <>
      <LocationHero
        city="Miami"
        state="FL"
        tagline="Sun-soaked luxury for your sneakers"
        description="Premium sneaker cleaning in the heart of Miami. We handle everything from limited edition Jordans to luxury designer kicks."
        bgTheme="tropical"
      />
      <TrustBar />
      <HowItWorks />
      <BeforeAfter />
      <ServicesSection />
      <LocationPricing city="Miami" />
      <Reviews />
      <FAQ />
      <LocationCTA city="Miami" />
    </>
  );
}
