import PersonaPage from "@/components/screens/personapage";

export const researchersData = {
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
    title: "Challenges",
    highlightedText: "Researchers Face",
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
    title: "AI-Powered",
    highlightedText: "Solutions",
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
  showCareerChargePromo: true,
};
export default function ResearchersPage() {
  return <PersonaPage data={researchersData} />;
}
