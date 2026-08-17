import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import {
  getSiteSettings,
  getSuitableConditions,
  getTestimonials,
  getFaqItems,
} from "@/lib/content";
import { Hero } from "@/sections/home/Hero";
import { WhyNeeded } from "@/sections/home/WhyNeeded";
import { SuitableFor } from "@/sections/home/SuitableFor";
import { Features } from "@/sections/home/Features";
import { HowItWorks } from "@/sections/home/HowItWorks";
import { Testimonials } from "@/sections/home/Testimonials";
import { FaqPreview } from "@/sections/home/FaqPreview";
import { CtaSection } from "@/sections/home/CtaSection";

export const metadata: Metadata = buildMetadata({
  title: "犬貓居家氧氣治療・氧氣機租借與販售",
  description:
    "寵物呼吸提供專業寵物居家氧氣治療、氧氣機租借與販售，協助心臟病、肺部疾病、術後恢復與高齡犬貓在家獲得穩定安心的氧氣照護。",
  path: "/",
});

export default async function HomePage() {
  const [settings, conditions, testimonials, faqItems] = await Promise.all([
    getSiteSettings(),
    getSuitableConditions(),
    getTestimonials(),
    getFaqItems(),
  ]);

  return (
    <>
      <Hero settings={settings} />
      <WhyNeeded />
      <SuitableFor conditions={conditions} />
      <Features />
      <HowItWorks />
      <Testimonials testimonials={testimonials} />
      <FaqPreview items={faqItems} />
      <CtaSection settings={settings} />
    </>
  );
}
