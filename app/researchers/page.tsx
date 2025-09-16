import CircleIcon from "@/components/icons/circle";
import CompassIcon from "@/components/icons/compass-gps";
import NewspaperIcon from "@/components/icons/newspaper";
import PersonaPage from "@/components/screens/personapage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Academic Researchers - Careerlink | AI Research Assistant",
  description: "Accelerate your research with AI-powered tools. Streamline literature reviews, writing, and data analysis for breakthrough discoveries with Careerlink.",
  keywords: ["Careerlink", "Academic Research", "AI Research", "Literature Review", "Data Analysis", "Academic AI", "AI Community", "AI Hub", "AI Circle", "TSC"],
  openGraph: {
    title: "Academic Researchers - Careerlink | AI Research Assistant",
    description: "Accelerate your research with AI-powered tools. Streamline literature reviews, writing, and data analysis for breakthrough discoveries with Careerlink.",
    url: "https://careerlink.ai/researchers",
    type: "website",
    images: [
      {
        url: "https://starleaders-dev.s3.amazonaws.com/media/group_cover_images/careerlink-banner_r4cW46Q.png",
        width: 1200,
        height: 630,
        alt: "Careerlink for Academic Researchers"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Academic Researchers - Careerlink | AI Research Assistant",
    description: "Accelerate your research with AI-powered tools. Streamline literature reviews, writing, and data analysis for breakthrough discoveries with Careerlink.",
    images: ["https://starleaders-dev.s3.amazonaws.com/media/group_cover_images/careerlink-banner_r4cW46Q.png"]
  },
  alternates: {
    canonical: "https://careerlink.ai/researchers"
  }
};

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
    title: "Research. Publish. Impact.",
    subtitle:
      "Join thousands of researchers advancing their academic careers with AI.",
    items: [
      {
        icon: CompassIcon,
        value: "750+",
        label: "assessed their AI proficiency",
        color: "bg-blue-100 text-blue-600",
        iconsize: "w-4 h-4",
      },
      {
        icon: NewspaperIcon,
        value: "14+",
        label: "real world use cases",
        color: "bg-green-100 text-green-600",
        iconsize: "w-4 h-4",
      },
      {
        icon: CircleIcon,
        value: "14+",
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
