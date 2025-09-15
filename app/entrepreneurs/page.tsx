import CircleIcon from "@/components/icons/circle";
import CompassIcon from "@/components/icons/compass-gps";
import NewspaperIcon from "@/components/icons/newspaper";
import PersonaPage from "@/components/screens/personapage";
import { Briefcase, Target, Users } from "lucide-react";

const entrepreneursData = {
  badge: {
    icon: "rocket",
    text: "For Entrepreneurs",
  },
  hero: {
    title: "AI is your",
    highlightedText: "co-founder to launch ideas faster & smarter",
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
    title: "Launch. Learn. Scale.",
    subtitle:
      "Join thousands of entrepreneurs accelerating their startups with AI.",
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
        value: "12+",
        label: "real world use cases",
        color: "bg-green-100 text-green-600",
        iconsize: "w-4 h-4",
      },
      {
        icon: CircleIcon,
        value: "9+",
        label: "circles completed",
        color: "bg-purple-100 text-purple-600",
        iconsize: "w-4 h-4",
      },
    ],
  },
  showCareerChargePromo: true,
};
export default function EntrepreneursPage() {
  return <PersonaPage data={entrepreneursData} />;
}
