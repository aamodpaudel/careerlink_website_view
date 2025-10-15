import PersonaPage from "@/components/screens/personapage";
import { link } from "fs";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Entrepreneurs - Careerlink | AI Co-founder for Startups",
  description: "Transform your startup journey with AI-powered tools. Accelerate validation, reduce costs, and spot opportunities with your AI co-founder on Careerlink.",
  keywords: ["Careerlink", "Entrepreneurs", "AI Co-founder", "Startup AI", "Business Validation", "AI Tools", "AI Community", "AI Hub", "AI Circle", "TSC"],
  openGraph: {
    title: "Entrepreneurs - Careerlink | AI Co-founder for Startups",
    description: "Transform your startup journey with AI-powered tools. Accelerate validation, reduce costs, and spot opportunities with your AI co-founder on Careerlink.",
    url: "https://careerlink.ai/entrepreneurs",
    type: "website",
    images: [
      {
        url: "https://starleaders-dev.s3.amazonaws.com/media/group_cover_images/careerlink-banner_r4cW46Q.png",
        width: 1200,
        height: 630,
        alt: "Careerlink for Entrepreneurs"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Entrepreneurs - Careerlink | AI Co-founder for Startups",
    description: "Transform your startup journey with AI-powered tools. Accelerate validation, reduce costs, and spot opportunities with your AI co-founder on Careerlink.",
    images: ["https://starleaders-dev.s3.amazonaws.com/media/group_cover_images/careerlink-banner_r4cW46Q.png"]
  },
  alternates: {
    canonical: "https://careerlink.ai/entrepreneurs"
  }
};

const entrepreneursData = {
  badge: {
    icon: "rocket",
    text: "For Entrepreneurs",
  },
  hero: {
    title: "Launch ideas faster with AI as your",
    highlightedText: "co-founder",

    subtitle:
      "Transform your startup journey with AI-powered tools that accelerate validation, reduce costs, and help you spot opportunities in the evolving business landscape.",
  },
  image: {
    src: "/images/business-professional.png",
    alt: "Two business professionals shaking hands in a modern office setting",
  },
  challenges: {
    title: "Entrepreneurs Face",
    highlightedText: "Challenges",
    subtitle:
      "Common obstacles that slow down startup progress and threaten business success in today's competitive market.",
    items: [
      {
        title: "Speed of Prototyping & Validation",
        description:
          "Traditional customer discovery and MVP testing takes months, delaying time-to-market and burning runway.",
      },
      {
        title: "High Cost of Building Products",
        description:
          "Hiring several engineers, designers, & business analysts is expensive and strains limited startup resources.",
      },
      {
        title: "Industry Dynamics & Disruption",
        description:
          "Every sector is shifting due to AI, & founders risk being left behind without adapting to new technologies.",
      },
    ],
  },
  solutions: {
    title: "Solutions",
    highlightedText: "AI-Powered",
    subtitle:
      "Revolutionary tools that transform entrepreneurial challenges into competitive advantages and faster growth.",
    items: [
      {
        icon: "lightbulb",
        title: "Validate Ideas Fast",
        description:
          "Generate mockups, prototypes, and MVPs in days to test with real customers and act quick on insights.",
      },
      {
        icon: "dollar-sign",
        title: "Cut Costs & Scale Lean",
        description:
          "Build products and analyze data without a big team using minimal resources while maintaining quality.",
      },
      {
        icon: "search",
        title: "Spot New Opportunities",
        description:
          "Understand how AI transforms industries and position your startup to win in the changing landscape.",
      },
    ],
  },
  stats: {
    title: "Featured Circles",
    subtitle: "Join thousands of students advancing their future with AI.",
    items: [
      {
        icon: () => null,
        value: "Turn AI into Business Opportunity",
        label: "For Startup Founders and Entrepreneurs",
        color: "bg-pink-100 text-pink-600",
        iconsize: "w-5 h-5",
        link: "https://gps.careerlink.ai/circle/turn-ai-into-business-opportunity-startup-founders-and-entrepreneurs-f268189269",
      },
      {
        icon: () => null,
        value: "Building AI-Ready Teams",
        label: "Designing, Deploying, Working with AI Agents in Enterprise",
        color: "bg-pink-200 text-pink-700",
        iconsize: "w-5 h-5",
        link: "https://gps.careerlink.ai/circle/building-ai-ready-teams-designing-deploying-and-working-with-ai-agents-in-the-enterprise-a93cc92e8f",
      },
      {
        icon: () => null,
        value: "Vibe Coding",
        label: "AI-Powered MVP Building for Beginners",
        color: "bg-pink-300 text-pink-800",
        iconsize: "w-5 h-5",
        link: "https://gps.careerlink.ai/circle/building-full-stack-web-applications-with-windsurf-ide-python-and-reactjs-5051450559",
      },
    ],
  },
  showCareerChargePromo: true,
};
export default function EntrepreneursPage() {
  return <PersonaPage data={entrepreneursData} />;
}
