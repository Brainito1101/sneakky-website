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
  title: "New York Sneaker Cleaning | sneakkyklean",
  description:
    "NYC's premier sneaker cleaning service. Luxury urban care for your kicks — pickup, delivery, and the Klean Club membership.",
};

export default function NewYorkPage() {
  return (
    <>
      <LocationHero
        city="New York"
        state="NY"
        tagline="Luxury urban editorial sneaker care"
        description="NYC's premier sneaker cleaning service. We clean, restore, and protect the most sought-after kicks in the city."
        bgTheme="urban"
      />
      <TrustBar />
      <HowItWorks />
      <BeforeAfter />
      <ServicesSection />
      <LocationPricing city="New York" />
      <Reviews />
      <FAQ />
      <LocationCTA city="New York" />
    </>
  );
}
