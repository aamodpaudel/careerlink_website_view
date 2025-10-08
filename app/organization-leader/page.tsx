import PersonaPage from "@/components/screens/personapage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Organization Leader - Careerlink | AI for Strategic Leadership",
  description: "Empower your leadership with AI-driven insights. Transform team productivity, strategic decision-making, and organizational growth with Careerlink.",
  keywords: ["Careerlink", "Organization Leader", "Leadership AI", "Strategic Management", "AI Leadership", "Business Strategy", "AI Community", "AI Hub", "AI Circle", "TSC"],
  openGraph: {
    title: "Organization Leader - Careerlink | AI for Strategic Leadership",
    description: "Empower your leadership with AI-driven insights. Transform team productivity, strategic decision-making, and organizational growth with Careerlink.",
    url: "https://careerlink.ai/organization-leader",
    type: "website",
    images: [
      {
        url: "https://starleaders-dev.s3.amazonaws.com/media/group_cover_images/careerlink-banner_r4cW46Q.png",
        width: 1200,
        height: 630,
        alt: "Careerlink for Organization Leaders"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Organization Leader - Careerlink | AI for Strategic Leadership",
    description: "Empower your leadership with AI-driven insights. Transform team productivity, strategic decision-making, and organizational growth with Careerlink.",
    images: ["https://starleaders-dev.s3.amazonaws.com/media/group_cover_images/careerlink-banner_r4cW46Q.png"]
  },
  alternates: {
    canonical: "https://careerlink.ai/organization-leader"
  }
};

const organizationLeaderData = {
  badge: {
    icon: "crown",
    text: "For Organization Leaders",
  },
  hero: {
    title: "AI-Powered",
    highlightedText: "Strategic Leadership",
    subtitle:
      "Transform your organization with AI-driven insights that enhance decision-making, optimize team performance, and accelerate strategic growth initiatives.",
  },
  image: {
    src: "/images/org_leader.jpg",
    alt: "Executive leader presenting strategy to diverse team in modern boardroom",
  },
  challenges: {
    title: "Organization Leaders Face ",
    highlightedText: "Complex Challenges",
    subtitle:
      "Critical leadership obstacles that impact organizational efficiency, strategic execution, and competitive advantage.",
    items: [
      {
        title: "Data-Driven Decision Making",
        description:
          "Complex market data, performance metrics, and stakeholder feedback require sophisticated analysis for strategic decisions.",
      },
      {
        title: "Team Performance Optimization",
        description:
          "Managing diverse teams, identifying skill gaps, and maintaining productivity across departments while fostering innovation.",
      },
      {
        title: "Strategic Planning & Execution",
        description:
          "Balancing long-term vision with short-term objectives while adapting to market changes and organizational growth.",
      },
    ],
  },
  solutions: {
    title: "AI-Enhanced",
    highlightedText: "Leadership Solutions",
    subtitle:
      "Advanced AI tools that transform leadership challenges into strategic advantages and organizational excellence.",
    items: [
      {
        icon: "trending-up",
        title: "Strategic Analytics",
        description:
          "Leverage AI to analyze market trends, performance data, and competitive intelligence for informed strategic decisions.",
      },
      {
        icon: "users",
        title: "Team Intelligence",
        description:
          "Use AI insights to optimize team composition, identify development opportunities, and enhance collaborative performance.",
      },
      {
        icon: "target",
        title: "Execution Excellence",
        description:
          "AI-powered project tracking, risk assessment, and resource optimization to ensure strategic initiatives succeed.",
      },
    ],
  },
  stats: {
    title: "Leadership Circles",
    subtitle:
      "Join visionary leaders transforming organizations with AI-powered strategies.",
    items: [
      {
        icon: () => null,
        value: "AI Strategy & Implementation",
        label: "Leading Digital Transformation in Modern Organizations",
        color: "bg-purple-100 text-purple-600",
        iconsize: "w-5 h-5",
      },
      {
        icon: () => null,
        value: "Data-Driven Leadership",
        label: "Making Strategic Decisions with AI Analytics",
        color: "bg-purple-200 text-purple-700",
        iconsize: "w-5 h-5",
      },
      {
        icon: () => null,
        value: "Team Performance AI",
        label: "Optimizing Human Capital with Intelligent Insights",
        color: "bg-purple-300 text-purple-800",
        iconsize: "w-5 h-5",
      },
    ],
  },
  showCareerChargePromo: true,
};

export default function OrganizationLeaderPage() {
  return <PersonaPage data={organizationLeaderData} />;
}