import CareerChargePromo from "@/components/screens/careerChargePromo";
import CareerStageSection from "@/components/screens/careeragents/individual/careerstageSection";
import Herosection from "@/components/screens/careeragents/individual/herosection";
import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Career Agents - Careerlink | AI-Powered Career Guidance",
  description: "Access AI-powered career agents tailored for every career stage. Get personalized guidance from high school to advanced career levels with Careerlink.",
  keywords: ["Careerlink", "Career Agents", "AI Career Guidance", "Career Development", "AI Mentors", "AI Community", "AI Hub", "AI Circle", "TSC"],
  openGraph: {
    title: "Career Agents - Careerlink | AI-Powered Career Guidance",
    description: "Access AI-powered career agents tailored for every career stage. Get personalized guidance from high school to advanced career levels with Careerlink.",
    url: "https://careerlink.ai/careeragents",
    type: "website",
    images: [
      {
        url: "https://starleaders-dev.s3.amazonaws.com/media/group_cover_images/careerlink-banner_r4cW46Q.png",
        width: 1200,
        height: 630,
        alt: "Careerlink Career Agents"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Career Agents - Careerlink | AI-Powered Career Guidance",
    description: "Access AI-powered career agents tailored for every career stage. Get personalized guidance from high school to advanced career levels with Careerlink.",
    images: ["https://starleaders-dev.s3.amazonaws.com/media/group_cover_images/careerlink-banner_r4cW46Q.png"]
  },
  alternates: {
    canonical: "https://careerlink.ai/careeragents"
  }
};

export default function CareerGPS() {
  return (
    <>
      <Herosection />
      <CareerStageSection />
      <CareerChargePromo />
    </>
  );
}
