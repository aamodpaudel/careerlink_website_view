import AICircleHelp from "@/components/screens/aicircle/aicirclehelp";
import AICircleWork from "@/components/screens/aicircle/aicircleWorks";
import HeroSection from "@/components/screens/aicircle/herosection";
import RequestCircleBanner from "@/components/screens/aitraining/request-circle-banner";
import { UseCasesSection } from "@/components/screens/aitraining/usecase-selection";
import CareerCirclePromo from "@/components/screens/careerCirclePromo";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Training - Careerlink | Professional AI Skill Development",
  description:
    "Learn in AI in Circles. A Circle is a tight-knit cohort where you solve real use cases with peers, guided by a Circle Leader. Apply for Training",
  keywords: [
    "Careerlink",
    "AI Training",
    "AI Education",
    "Machine Learning",
    "Data Science",
    "AI Skills",
    "AI Community",
    "AI Hub",
    "AI Circle",
    "TSC",
  ],
  openGraph: {
    title: "AI Training - Careerlink | Professional AI Skill Development",
    description:
      "Learn in AI in Circles. A Circle is a tight-knit cohort where you solve real use cases with peers, guided by a Circle Leader. Apply for Training",
    url: "https://careerlink.ai/aitraining",
    type: "website",
    images: [
      {
        url: "https://starleaders-dev.s3.amazonaws.com/media/group_cover_images/careerlink-banner_r4cW46Q.png",
        width: 1200,
        height: 630,
        alt: "Careerlink AI Training",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Training - Careerlink | Professional AI Skill Development",
    description:
      "Learn in AI in Circles. A Circle is a tight-knit cohort where you solve real use cases with peers, guided by a Circle Leader. Apply for Training",
    images: [
      "https://starleaders-dev.s3.amazonaws.com/media/group_cover_images/careerlink-banner_r4cW46Q.png",
    ],
  },
  alternates: {
    canonical: "https://careerlink.ai/aitraining",
  },
};

export default function CareerCircle() {
  
  return (
    <>
      <HeroSection />
      <AICircleWork />
      <UseCasesSection />
      <RequestCircleBanner />
      <AICircleHelp />
      <CareerCirclePromo />
    </>
  );
}
