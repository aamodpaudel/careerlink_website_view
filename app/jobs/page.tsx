import Herosection from "@/components/jobs/Herosection";
import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Jobs - Careerlink | Find Your Dream AI Career",
  description: "Discover the latest AI job opportunities. Connect with top employers and find your perfect AI career match on Careerlink.",
  keywords: ["Careerlink", "AI Jobs", "AI Careers", "Machine Learning Jobs", "Data Science Jobs", "AI Community", "AI Hub", "AI Circle", "TSC"],
  openGraph: {
    title: "AI Jobs - Careerlink | Find Your Dream AI Career",
    description: "Discover the latest AI job opportunities. Connect with top employers and find your perfect AI career match on Careerlink.",
    url: "https://careerlink.ai/jobs",
    type: "website",
    images: [
      {
        url: "https://starleaders-dev.s3.amazonaws.com/media/group_cover_images/careerlink-banner_r4cW46Q.png",
        width: 1200,
        height: 630,
        alt: "Careerlink AI Jobs Platform"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Jobs - Careerlink | Find Your Dream AI Career",
    description: "Discover the latest AI job opportunities. Connect with top employers and find your perfect AI career match on Careerlink.",
    images: ["https://starleaders-dev.s3.amazonaws.com/media/group_cover_images/careerlink-banner_r4cW46Q.png"]
  },
  alternates: {
    canonical: "https://careerlink.ai/jobs"
  }
};

export default function Jobs() {
  return <Herosection />;
}
