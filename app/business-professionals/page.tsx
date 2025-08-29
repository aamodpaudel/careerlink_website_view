import PersonaPage from "@/components/screens/personapage";

export const businessProfessionalsData = {
  badge: {
    icon: "briefcase",
    text: "For Business Professionals",
  },
  hero: {
    title: "Utilize AI as Your",
    highlightedText: "Daily Job Partner for Efficiency",
    subtitle:
      "Transform your workday with AI-powered tools that automate routine tasks, extract insights from data, and streamline processes for maximum productivity.",
  },
  image: {
    src: "/images/hero-businessgps.jpg",
    alt: "Business team collaborating around a laptop in a professional setting",
  },
  challenges: {
    title: "Challenges Business",
    highlightedText: "Professionals Face",
    subtitle:
      "Common workplace obstacles that reduce productivity and limit professional growth across all levels.",
    items: [
      {
        title: "Repetitive Work",
        description:
          "Reports, emails, scheduling, compliance docs & customer replies eat up valuable time that could be spent on strategic work.",
      },
      {
        title: "Information Overload",
        description:
          "Endless spreadsheets, CRMs, inboxes make it hard to find the right data fast when making critical decisions.",
      },
      {
        title: "Inefficient Onboarding & Training",
        description:
          "New hires ramp up slowly; senior staff lose time mentoring and training instead of focusing on high-impact work.",
      },
    ],
  },
  solutions: {
    title: "AI-Powered",
    highlightedText: "Solutions",
    subtitle:
      "Revolutionary tools that transform workplace challenges into streamlined processes and enhanced productivity.",
    items: [
      {
        icon: "settings",
        title: "Automate the Routine",
        description:
          "Draft reports, summarize the meetings, & handle repetitive emails with ease, freeing time for strategic work.",
      },
      {
        icon: "file-text",
        title: "Quick Document Insights",
        description:
          "Retrieve key facts, trends from docs, spreadsheets to make data driven decision faster and more accurately.",
      },
      {
        icon: "users",
        title: "Streamline Onboarding",
        description:
          "Use AI to create guides, answer FAQs, & provide mentorship on-demand for new recruits at any level.",
      },
    ],
  },
  showCareerChargePromo: true,
};

export default function BusinessProfessionalsPage() {
  return <PersonaPage data={businessProfessionalsData} />;
}
