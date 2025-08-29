import PersonaPage from "@/components/screens/personapage";

export const entrepreneursData = {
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
    title: "Challenges",
    highlightedText: "Entrepreneurs Face",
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
    title: "AI-Powered",
    highlightedText: "Solutions",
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
  showCareerChargePromo: true,
};
export default function EntrepreneursPage() {
  return <PersonaPage data={entrepreneursData} />;
}
