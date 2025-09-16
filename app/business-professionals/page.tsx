import CircleIcon from "@/components/icons/circle";
import CompassIcon from "@/components/icons/compass-gps";
import NewspaperIcon from "@/components/icons/newspaper";
import PersonaPage from "@/components/screens/personapage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Business Professionals - Careerlink | AI for Workplace Efficiency",
  description: "Transform your workday with AI-powered tools. Automate tasks, extract insights, and streamline processes for maximum productivity with Careerlink.",
  keywords: ["Careerlink", "Business Professionals", "AI Tools", "Workplace Efficiency", "AI Automation", "Business AI", "AI Community", "AI Hub", "AI Circle", "TSC"],
  openGraph: {
    title: "Business Professionals - Careerlink | AI for Workplace Efficiency",
    description: "Transform your workday with AI-powered tools. Automate tasks, extract insights, and streamline processes for maximum productivity with Careerlink.",
    url: "https://careerlink.ai/business-professionals",
    type: "website",
    images: [
      {
        url: "https://starleaders-dev.s3.amazonaws.com/media/group_cover_images/careerlink-banner_r4cW46Q.png",
        width: 1200,
        height: 630,
        alt: "Careerlink for Business Professionals"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Business Professionals - Careerlink | AI for Workplace Efficiency",
    description: "Transform your workday with AI-powered tools. Automate tasks, extract insights, and streamline processes for maximum productivity with Careerlink.",
    images: ["https://starleaders-dev.s3.amazonaws.com/media/group_cover_images/careerlink-banner_r4cW46Q.png"]
  },
  alternates: {
    canonical: "https://careerlink.ai/business-professionals"
  }
};

const businessProfessionalsData = {
  badge: {
    icon: "briefcase",
    text: "For Business Professionals",
  },
  hero: {
    title: "Utilize AI as Your",
    highlightedText: "Daily Job Partner for Efficiency",
    subtitle:
      "Transform your workday with AI-powered tools that automate routine tasks, extract insights from data, and streamline processes for maximum productivity.",
  },
  image: {
    src: "/images/entrepurener.png",
    alt: "Business team collaborating around a laptop in a professional setting",
  },
  challenges: {
    title: "Business Professionals Face ",
    highlightedText: "Challenges",
    subtitle:
      "Common workplace obstacles that reduce productivity and limit professional growth across all levels.",
    items: [
      {
        title: "Repetitive Work",
        description:
          "Reports, emails, scheduling, compliance docs & customer replies eat up valuable time that could be spent on strategic work.",
      },
      {
        title: "Information Overload",
        description:
          "Endless spreadsheets, CRMs, inboxes make it hard to find the right data fast when making critical decisions.",
      },
      {
        title: "Inefficient Onboarding & Training",
        description:
          "New hires ramp up slowly; senior staff lose time mentoring and training instead of focusing on high-impact work.",
      },
    ],
  },
  solutions: {
    title: "Solutions",
    highlightedText: "AI-Powered",
    subtitle:
      "Revolutionary tools that transform workplace challenges into streamlined processes and enhanced productivity.",
    items: [
      {
        icon: "settings",
        title: "Automate the Routine",
        description:
          "Draft reports, summarize the meetings, & handle repetitive emails with ease, freeing time for strategic work.",
      },
      {
        icon: "file-text",
        title: "Quick Document Insights",
        description:
          "Retrieve key facts, trends from docs, spreadsheets to make data driven decision faster and more accurately.",
      },
      {
        icon: "users",
        title: "Streamline Onboarding",
        description:
          "Use AI to create guides, answer FAQs, & provide mentorship on-demand for new recruits at any level.",
      },
    ],
  },
  stats: {
    title: "Boost Productivity with AI",
    subtitle:
      "Join thousands of professionals advancing their careers with AI.",
    items: [
      {
        icon: CompassIcon,
        value: "600+",
        label: "assessed their AI proficiency",
        color: "bg-blue-100 text-blue-600",
        iconsize: "w-5 h-5",
      },
      {
        icon: NewspaperIcon,
        value: "20+",
        label: "real world use cases",
        color: "bg-green-100 text-green-600",
        iconsize: "w-5 h-5",
      },
      {
        icon: CircleIcon,
        value: "9+",
        label: "circles completed",
        color: "bg-purple-100 text-purple-600",
        iconsize: "w-5 h-5",
      },
    ],
  },
  showCareerChargePromo: true,
};

export default function BusinessProfessionalsPage() {
  return <PersonaPage data={businessProfessionalsData} />;
}
