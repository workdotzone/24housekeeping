import type { Metadata } from "next";
import { SITE } from "@/config/site";
import HeroWithForm from "@/components/home/HeroWithForm";
import ServicesAndPricing from "@/components/home/ServicesAndPricing";
import IndustriesAndProcess from "@/components/home/IndustriesAndProcess";
import ReviewsAndSeoGuide from "@/components/home/ReviewsAndSeoGuide";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title:
    "Home Deep Cleaning & Housekeeping Services in Mumbai | 24 Housekeeping",
  description:
    "Book 24/7 home deep cleaning, sofa sanitization & corporate housekeeping in Mumbai, Thane, Navi Mumbai & Pune. Police-verified staff & transparent pricing.",
  alternates: { canonical: SITE.domain },
};

export default function HomePage() {
  return (
    <>
      <HeroWithForm />
      <ServicesAndPricing />
      <IndustriesAndProcess />
      <ReviewsAndSeoGuide />
    </>
  );
}