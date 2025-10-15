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
    text: "For Software Developers",
  },
  hero: {
    title: "Build, Develop & Design",
    highlightedText: "10x Faster",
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
    title: "Featured Circles",
    subtitle: "Join thousands of students advancing their future with AI.",
    items: [
      {
        icon: () => null,
        value: "Vibe Coding",
        label: " AI-Powered MVP Building for Beginners",
        color: "bg-pink-100 text-pink-600",
        iconsize: "w-5 h-5",
        link: "https://gps.careerlink.ai/circle/building-full-stack-web-applications-with-windsurf-ide-python-and-reactjs-5051450559",
      },
      {
        icon: () => null,
        value: "Building Collaborative AI Agents",
        label: "Leveraging AI Agents to complete complex work",
        color: "bg-pink-200 text-pink-700",
        iconsize: "w-5 h-5",
        link: "https://gps.careerlink.ai/circle/mastering-python-for-intelligent-automation-acdb65cf45",
      },
      {
        icon: () => null,
        value: "Prompt Engineering",
        label: "Everyday AI Skills for the Modern Workplace",
        color: "bg-pink-300 text-pink-800",
        iconsize: "w-5 h-5",
        link: "https://gps.careerlink.ai/circle/prompt-engineering-everyday-ai-skills-for-the-modern-workplace-1d3a0f5092",
      },
    ],
  },
  showCareerChargePromo: true,
};
export default function TechBuildersPage() {
  return <PersonaPage data={techBuildersData} />;
}
