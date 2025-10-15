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
    text: "For Researchers/Educators",
  },
  hero: {
    title: "Accelerate Your",
    highlightedText: "Research and Grant Process",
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
    title: "Featured Circles",
    subtitle: "Join thousands of students advancing their future with AI.",
    items: [
      {
        icon: () => null,
        value: "Learn essential AI skills ",
        label: "For academic research and publications and grants ",
        color: "bg-pink-100 text-pink-600",
        iconsize: "w-5 h-5",
        link: "https://gps.careerlink.ai/circle/learn-essential-ai-skills-for-academic-research-and-publications-and-grants-intermediate-level-9c00e7c815",
      },
      {
        icon: () => null,
        value: "Become Productive",
        label: "at Home and Work Using AI",
        color: "bg-pink-200 text-pink-700",
        iconsize: "w-5 h-5",
        link: "https://gps.careerlink.ai/circle/become-productive-at-home-and-work-using-ai-da933d0f16",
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
export default function ResearchersPage() {
  return <PersonaPage data={researchersData} />;
}
