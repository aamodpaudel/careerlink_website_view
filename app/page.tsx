
import CareerChargePromo from "@/components/screens/careerChargePromo";
import FeaturedGroups from "@/components/screens/featuredGroup";
import AISolutions from "@/components/screens/landing/ai-solutions";
import HeroSectionBanner from "@/components/screens/landing/new-herosection";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Careerlink - AI Jobs, Training & Career Growth",
  description: "Discover AI-powered career opportunities, training, and jobs. Join Careerlink to connect, learn, and grow your career in the AI era.",
  keywords: ["Careerlink", "AI", "Jobs", "Career", "AI Training", "AI Careers", "AI Community", "AI Hub", "AI Circle", "TSC"],
  openGraph: {
    title: "Careerlink - AI Jobs, Training & Career Growth",
    description: "Discover AI-powered career opportunities, training, and jobs. Join Careerlink to connect, learn, and grow your career in the AI era.",
    url: "https://careerlink.ai/",
    type: "website",
    images: [
      {
        url: "https://starleaders-dev.s3.amazonaws.com/media/group_cover_images/careerlink-banner_r4cW46Q.png",
        width: 1200,
        height: 630,
        alt: "Careerlink - AI Jobs and Career Training Platform"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Careerlink - AI Jobs, Training & Career Growth",
    description: "Discover AI-powered career opportunities, training, and jobs. Join Careerlink to connect, learn, and grow your career in the AI era.",
    images: ["https://starleaders-dev.s3.amazonaws.com/media/group_cover_images/careerlink-banner_r4cW46Q.png"]
  },
  alternates: {
    canonical: "https://careerlink.ai/"
  }
};

export default function Home() {
  return (
    <>
      <HeroSectionBanner />
      <AISolutions />
      <FeaturedGroups domain_type="community" group_type="circle" />
      <CareerChargePromo />
    </>
  );
}
