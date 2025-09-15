import PersonaPage from "@/components/screens/personapage";
import { Briefcase, Target, Users } from "lucide-react";


const techBuildersData = {
  badge: {
    icon: "code",
    text: "For Tech Builders",
  },
  hero: {
    title: "AI: Your",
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
    title: "Learn. Apply. Grow.",
    subtitle:
      "Join thousands of professionals advancing their careers with AI.",
    items: [
      {
        icon: Briefcase,
        value: "600+",
        label: "assessed their AI proficiency",
        color: "bg-blue-100 text-blue-600",
        iconsize: "w-4 h-4",
      },
      {
        icon: Target,
        value: "60+",
        label: "real world use cases",
        color: "bg-green-100 text-green-600",
        iconsize: "w-4 h-4",
      },
      {
        icon: Users,
        value: "600+",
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
