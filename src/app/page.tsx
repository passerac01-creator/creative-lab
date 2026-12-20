import type { Metadata } from "next";
import { ExpertiseShowcase } from "@/components/home/ExpertiseShowcase";
import { FeaturedWork } from "@/components/home/FeaturedWork";
import { FinalCta } from "@/components/home/FinalCta";
import { Hero } from "@/components/home/Hero";
import { Manifesto } from "@/components/home/Manifesto";
import { PacksSection } from "@/components/home/PacksSection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { WhyUs } from "@/components/home/WhyUs";
import { FaqSection } from "@/components/sections/FaqSection";
import { faqItems } from "@/data/faq";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: {
    absolute: "Creative Lab — Studio de création digitale, sites web, applications & motion design",
  },
  description: siteConfig.description,
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Manifesto />
      <ExpertiseShowcase />
      <FeaturedWork />
      <WhyUs />
      <ProcessSection />
      <PacksSection />
      <FaqSection
        id="faq"
        eyebrow="Questions fréquentes"
        withSchema
        items={faqItems}
      />
      <FinalCta />
    </>
  );
}
