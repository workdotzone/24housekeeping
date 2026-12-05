import type { Metadata } from "next";
import { SITE } from "@/config/site";
import HeroWithForm from "@/components/home/HeroWithForm";
import ServicesAndPricing from "@/components/home/ServicesAndPricing";
import IndustriesAndProcess from "@/components/home/IndustriesAndProcess";
import ReviewsAndSeoGuide from "@/components/home/ReviewsAndSeoGuide";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { absolute: "Home & Office Cleaning in Mumbai | 24 Housekeeping" },
  description:
    "Book trusted home deep cleaning and housekeeping in Mumbai, Thane, Navi Mumbai & Pune. Verified teams, transparent pricing, and 24/7 booking.",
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