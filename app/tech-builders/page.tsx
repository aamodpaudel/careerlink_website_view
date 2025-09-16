import CircleIcon from "@/components/icons/circle";
import CompassIcon from "@/components/icons/compass-gps";
import NewspaperIcon from "@/components/icons/newspaper";
import PersonaPage from "@/components/screens/personapage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tech Builders - Careerlink | AI Co-pilot for Development",
  description: "Accelerate your development process with AI-powered tools. Build, develop, and design products faster with your AI co-pilot on Careerlink.",
  keywords: ["Careerlink", "Tech Builders", "AI Development", "Code Generation", "AI Co-pilot", "Software Development", "AI Community", "AI Hub", "AI Circle", "TSC"],
  openGraph: {
    title: "Tech Builders - Careerlink | AI Co-pilot for Development",
    description: "Accelerate your development process with AI-powered tools. Build, develop, and design products faster with your AI co-pilot on Careerlink.",
    url: "https://careerlink.ai/tech-builders",
    type: "website",
    images: [
      {
        url: "https://starleaders-dev.s3.amazonaws.com/media/group_cover_images/careerlink-banner_r4cW46Q.png",
        width: 1200,
        height: 630,
        alt: "Careerlink for Tech Builders"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Tech Builders - Careerlink | AI Co-pilot for Development",
    description: "Accelerate your development process with AI-powered tools. Build, develop, and design products faster with your AI co-pilot on Careerlink.",
    images: ["https://starleaders-dev.s3.amazonaws.com/media/group_cover_images/careerlink-banner_r4cW46Q.png"]
  },
  alternates: {
    canonical: "https://careerlink.ai/tech-builders"
  }
};

const techBuildersData = {
  badge: {
    icon: "code",
    text: "For Tech Builders",
  },
  hero: {
    title: "Your",
    highlightedText: "Co-pilot to Build, Develop & Design Products Faster",
    subtitle:
      "Supercharge your development workflow with AI tools that accelerate coding, debugging, and product innovation in the modern tech landscape.",
  },
  image: {
    src: "/images/tech.png",
    alt: "Developer coding on laptop with advanced development environment",
  },
  challenges: {
    title: "Tech Builders Face",
    highlightedText: "Challenges",
    subtitle:
      "Common obstacles that slow down development cycles and threaten career growth in the evolving tech industry.",
    items: [
      {
        title: "Job Disruption Risk",
        description:
          "Not adapting to AI means slower work, outdated methods, and risking irrelevance in the job market.",
      },
      {
        title: "High Pressure to Deliver Fast",
        description:
          "More expectations to prototype & code, debug & fix bugs in the product quickly under tight deadlines.",
      },
      {
        title: "Docs & Knowledge Access",
        description:
          "Writing good docs is painful/repetitive, finding right info later is even harder when working on complex projects.",
      },
    ],
  },
  solutions: {
    title: "Solutions",
    highlightedText: "AI-Powered",
    subtitle:
      "Revolutionary tools that transform development challenges into accelerated product delivery and career growth.",
    items: [
      {
        icon: "trending-up",
        title: "Future-Proof Dev Career",
        description:
          "Learn to integrate AI into your stack & stay relevant in the job market reducing lay off risks.",
      },
      {
        icon: "code",
        title: "Accelerate Development",
        description:
          "Prototype, code, debug & fix bugs faster to meet rising demands & expectations with AI assistance.",
      },
      {
        icon: "file-text",
        title: "Smarter Knowledgebase",
        description:
          "Draft documentation, summarize PRDs/tickets, instantly retrieve solutions reducing repetition.",
      },
    ],
  },
  stats: {
    title: "Boost Your Tech Career with AI",
    subtitle:
      "Join thousands of tech professionals advancing their careers with AI.",
    items: [
      {
        icon: CompassIcon,
        value: "75+",
        label: "assessed their AI proficiency",
        color: "bg-blue-100 text-blue-600",
        iconsize: "w-4 h-4",
      },
      {
        icon: NewspaperIcon,
        value: "9+",
        label: "real world use cases",
        color: "bg-green-100 text-green-600",
        iconsize: "w-4 h-4",
      },
      {
        icon: CircleIcon,
        value: "5+",
        label: "circles completed",
        color: "bg-purple-100 text-purple-600",
        iconsize: "w-4 h-4",
      },
    ],
  },
  showCareerChargePromo: true,
};
export default function TechBuildersPage() {
  return <PersonaPage data={techBuildersData} />;
}
