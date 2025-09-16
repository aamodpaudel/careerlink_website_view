import CareerChargePromo from "@/components/screens/careerChargePromo";
import FAQ from "@/components/screens/summercamp/FAQ";
import FlagshipProjects from "@/components/screens/summercamp/FlagshipProjects";
import HeroSection from "@/components/screens/summercamp/herosection";
import WeeklyJourney from "@/components/screens/summercamp/WeeklyJourney";
import WhyAISection from "@/components/screens/summercamp/WhyAISection";
import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Summer Camp - Careerlink | Learn AI Skills This Summer",
  description: "Join our AI Summer Camp to build real-world AI projects and skills. Learn from industry experts and accelerate your AI career with Careerlink.",
  keywords: ["Careerlink", "AI Summer Camp", "AI Training", "AI Education", "AI Projects", "AI Skills", "AI Community", "AI Hub", "AI Circle", "TSC"],
  openGraph: {
    title: "AI Summer Camp - Careerlink | Learn AI Skills This Summer",
    description: "Join our AI Summer Camp to build real-world AI projects and skills. Learn from industry experts and accelerate your AI career with Careerlink.",
    url: "https://careerlink.ai/aisummercamp",
    type: "website",
    images: [
      {
        url: "https://starleaders-dev.s3.amazonaws.com/media/group_cover_images/careerlink-banner_r4cW46Q.png",
        width: 1200,
        height: 630,
        alt: "Careerlink AI Summer Camp"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Summer Camp - Careerlink | Learn AI Skills This Summer",
    description: "Join our AI Summer Camp to build real-world AI projects and skills. Learn from industry experts and accelerate your AI career with Careerlink.",
    images: ["https://starleaders-dev.s3.amazonaws.com/media/group_cover_images/careerlink-banner_r4cW46Q.png"]
  },
  alternates: {
    canonical: "https://careerlink.ai/aisummercamp"
  }
};

export default function AISummerCamp() {
  return (
    <>
      <HeroSection />
      <WhyAISection />
      <FlagshipProjects />
      <WeeklyJourney />
      <FAQ />
      <CareerChargePromo />
    </>
  );
}
