import type { Metadata } from "next";
import { SITE } from "@/config/site";
import HeroWithForm from "@/components/home/HeroWithForm";
import ServicesAndPricing from "@/components/home/ServicesAndPricing";
import IndustriesAndProcess from "@/components/home/IndustriesAndProcess";
import ReviewsAndSeoGuide from "@/components/home/ReviewsAndSeoGuide";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: {
    absolute: "Home Deep Cleaning & Housekeeping in Mumbai | 24 Housekeeping",
  },
  description:
    "Book home deep cleaning, sofa and carpet cleaning, kitchen and bathroom cleaning, move-in cleaning, and office housekeeping in Mumbai, Thane, Navi Mumbai, and Pune.",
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