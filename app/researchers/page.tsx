import PersonaPage from "@/components/screens/personapage";
import { Briefcase, Target, Users } from "lucide-react";

const researchersData = {
  badge: {
    icon: "book-open",
    text: "For Academic Researchers",
  },
  hero: {
    title: "Accelerate Your",
    highlightedText: "Research, Publication and Grant Process",
    subtitle:
      "Transform your academic workflow with AI-powered tools that streamline literature reviews, writing, and data analysis for breakthrough discoveries.",
  },
  image: {
    src: "/images/hero-businessgps.jpg",
    alt: "Researcher working in a library surrounded by books",
  },
  challenges: {
    title: "Researchers Face",
    highlightedText: "Challenges",
    subtitle:
      "Common obstacles that slow down academic progress and research productivity.",
    items: [
      {
        title: "Information Overload",
        description:
          "Endless papers, data make it hard to keep up with latest knowledge across your field and related disciplines.",
      },
      {
        title: "Writing & Publishing",
        description:
          "Drafting the papers, grant applications, & reports is extremely time consuming and often bottlenecks research progress.",
      },
      {
        title: "Data Analysis",
        description:
          "Large, complex datasets slow down research progress and delay insights that could drive breakthrough discoveries.",
      },
    ],
  },
  solutions: {
    title: "Solutions",
    highlightedText: "AI-Powered",
    subtitle:
      "Revolutionary tools that transform research challenges into accelerated academic success.",
    items: [
      {
        icon: "book-open",
        title: "Smart Literature Reviews",
        description:
          "Summarize and organize massive amounts of research quickly, identifying key trends and gaps in your field.",
      },
      {
        icon: "edit",
        title: "Effortless Academic Writing",
        description:
          "Use AI to draft, edit, and refine papers and proposals with proper academic tone and structure.",
      },
      {
        icon: "lightbulb",
        title: "Faster Data Insights",
        description:
          "Apply AI tools to analyze data & uncover patterns with ease, accelerating your path to publication.",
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
export default function ResearchersPage() {
  return <PersonaPage data={researchersData} />;
}
