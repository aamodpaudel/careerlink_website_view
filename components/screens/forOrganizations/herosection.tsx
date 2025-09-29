import React from "react";
import GenericHeroSection from "@/components/herosection-generic";

const heroconfig = {
  title: {
    sections: [
      { text: "Supercharge Your " },
      { text: "Organization", highlight: true },
    ],
  },
  description:
    "Empower your organization, enhance recruitment, and develop strategic capabilities with the use of AI workforce & agents through our platform",
  avatars: [
    // avatars removed per request
  ],
  // stats/avatars removed as requested
  ctaText: "Try Careerlink for Free",
  ctaUrl: "/portal/organization",
  ctaIcon: true,
  imageSrc: "/organizational_background.png",
  imageAlt: "Organizational background",
};

export default function HeroSection() {
  return <GenericHeroSection {...heroconfig} />;
}
