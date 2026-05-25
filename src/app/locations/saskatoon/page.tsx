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
  title: "Saskatoon Sneaker Cleaning | sneakkyklean",
  description:
    "Premium sneaker cleaning in Saskatoon, SK. Clean, modern luxury care for your kicks — pickup, delivery, and the Klean Club membership.",
};

export default function SaskatoonPage() {
  return (
    <>
      <LocationHero
        city="Saskatoon"
        state="SK"
        tagline="Clean modern premium minimal aesthetic"
        description="Clean, modern premium sneaker care in Saskatoon. Bringing big-city quality to the prairies."
        bgTheme="minimal"
      />
      <TrustBar />
      <HowItWorks />
      <BeforeAfter />
      <ServicesSection />
      <LocationPricing city="Saskatoon" />
      <Reviews />
      <FAQ />
      <LocationCTA city="Saskatoon" />
    </>
  );
}
