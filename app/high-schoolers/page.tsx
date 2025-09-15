import CircleIcon from "@/components/icons/circle";
import CompassIcon from "@/components/icons/compass-gps";
import NewspaperIcon from "@/components/icons/newspaper";
import PersonaPage from "@/components/screens/personapage";
import { GraduationCap, Target, Users } from "lucide-react";

const highSchoolData = {
  badge: {
    icon: "graduation-cap",
    text: "For High School Students",
  },
  hero: {
    title: "Maximize Your",
    highlightedText: "College & Career",
    subtitle:
      "Navigate the complex world of college applications and career planning with AI-powered guidance tailored for your success.",
  },
  image: {
    src: "/images/hero-highschool.png",
    alt: "Students collaborating on college applications",
  },
  challenges: {
    title: "You Face",
    highlightedText: "Challenges",
    subtitle:
      "Common obstacles that high school students encounter on their path to success.",
    items: [
      {
        title: "College Application Stress",
        description:
          "Overwhelmed by college deadlines, financial aid complexities, major/minor choices, and extracurricular requirements.",
      },
      {
        title: "Career Relevance Uncertainty",
        description:
          "Unsure if your chosen degree will stay relevant as AI and automation transform the job market.",
      },
      {
        title: 'Pressure to "Stand Out"',
        description:
          "Confused about which projects and internships matter, with constant fear of missing opportunities.",
      },
    ],
  },
  solutions: {
    title: "Solutions",
    highlightedText: "AI-Powered",
    subtitle:
      "How our platform transforms these challenges into opportunities for growth.",
    items: [
      {
        icon: "graduation-cap",
        title: "Simplify College Process",
        description:
          "Get personalized guidance on applications, deadlines, majors, and financial aid with AI-powered recommendations.",
      },
      {
        icon: "target",
        title: "Future-Proof Your Career",
        description:
          "Learn AI skills to stay ahead of job market changes and align with future opportunities.",
      },
      {
        icon: "lightbulb",
        title: "Smart Recommendations",
        description:
          "AI helps identify the right projects, activities, and experiences to make you stand out.",
      },
    ],
  },
  stats: {
    title: "Achieve More with AI",
    subtitle: "Join thousands of students advancing their future with AI.",
    items: [
      {
        icon: CompassIcon,
        value: "150+",
        label: "assessed their AI proficiency",
        color: "bg-blue-100 text-blue-600",
        iconsize: "w-5 h-5",
      },
      {
        icon: NewspaperIcon,
        value: "10+",
        label: "real world use cases",
        color: "bg-green-100 text-green-600",
        iconsize: "w-5 h-5",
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

export default function HighSchoolersPage() {
  return <PersonaPage data={highSchoolData} />;
}
