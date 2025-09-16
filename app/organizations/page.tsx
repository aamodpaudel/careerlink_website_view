import BusinessGPSHelp from "@/components/screens/forOrganizations/businessgpsHelps";
import Herosection from "@/components/screens/forOrganizations/herosection";
import ImpactSection from "@/components/screens/forOrganizations/impact";
import BusinessPromo from "@/components/screens/businessPromo";
import React from "react";
import OrganizationSection from "@/components/screens/forOrganizations/organizationsection";
import ToolsSection from "@/components/screens/forOrganizations/toolssection";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Organizations - Careerlink | AI Solutions for Business",
  description: "Transform your organization with AI-powered solutions. Enhance productivity, streamline operations, and empower your workforce with Careerlink for Organizations.",
  keywords: ["Careerlink", "Organizations", "Business AI", "Enterprise AI", "AI Solutions", "Workforce AI", "AI Community", "AI Hub", "AI Circle", "TSC"],
  openGraph: {
    title: "Organizations - Careerlink | AI Solutions for Business",
    description: "Transform your organization with AI-powered solutions. Enhance productivity, streamline operations, and empower your workforce with Careerlink for Organizations.",
    url: "https://careerlink.ai/organizations",
    type: "website",
    images: [
      {
        url: "https://starleaders-dev.s3.amazonaws.com/media/group_cover_images/careerlink-banner_r4cW46Q.png",
        width: 1200,
        height: 630,
        alt: "Careerlink for Organizations"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Organizations - Careerlink | AI Solutions for Business",
    description: "Transform your organization with AI-powered solutions. Enhance productivity, streamline operations, and empower your workforce with Careerlink for Organizations.",
    images: ["https://starleaders-dev.s3.amazonaws.com/media/group_cover_images/careerlink-banner_r4cW46Q.png"]
  },
  alternates: {
    canonical: "https://careerlink.ai/organizations"
  }
};

export default function BusinessGPS() {
  return (
    <>
      <Herosection />
      <ImpactSection />
      <BusinessGPSHelp />
      <OrganizationSection />
      <ToolsSection />
      <BusinessPromo />
    </>
  );
}
