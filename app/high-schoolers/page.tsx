import PersonaPage from "@/components/screens/personapage";
import { link } from "fs";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "High School Students - Careerlink | College & Career Planning",
  description:
    "Navigate college applications and career planning with AI-powered guidance tailored for high school students. Start your career journey with Careerlink.",
  keywords: [
    "Careerlink",
    "High School",
    "College Planning",
    "Career Planning",
    "AI Guidance",
    "Students",
    "AI Community",
    "AI Hub",
    "AI Circle",
    "TSC",
  ],
  openGraph: {
    title: "High School Students - Careerlink | College & Career Planning",
    description:
      "Navigate college applications and career planning with AI-powered guidance tailored for high school students. Start your career journey with Careerlink.",
    url: "https://careerlink.ai/high-schoolers",
    type: "website",
    images: [
      {
        url: "https://starleaders-dev.s3.amazonaws.com/media/group_cover_images/careerlink-banner_r4cW46Q.png",
        width: 1200,
        height: 630,
        alt: "Careerlink for High School Students",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "High School Students - Careerlink | College & Career Planning",
    description:
      "Navigate college applications and career planning with AI-powered guidance tailored for high school students. Start your career journey with Careerlink.",
    images: [
      "https://starleaders-dev.s3.amazonaws.com/media/group_cover_images/careerlink-banner_r4cW46Q.png",
    ],
  },
  alternates: {
    canonical: "https://careerlink.ai/high-schoolers",
  },
};

const highSchoolData = {
  badge: {
    icon: "graduation-cap",
    text: "For Students - Schools/Colleges",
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
    title: "Featured Circles",
    subtitle: "Join thousands of students advancing their future with AI.",
    items: [
      {
        icon: () => null,
        value: "Parkinson's Detection",
        label: "Analyzing handwritten spirals for early diagnosis",
        color: "bg-blue-100 text-blue-600",
        iconsize: "w-5 h-5",
        link: "https://gps.careerlink.ai/circle/parkinsons-detection-analyzing-handwritten-spirals-for-early-diagnosis-9679c144b6",
      },
      {
        icon: () => null,
        value: "An Intro to AI Fine Tuning",
        label: "How to Enhance AI Models?",
        color: "bg-green-100 text-green-600",
        iconsize: "w-5 h-5",
        link: "https://gps.careerlink.ai/circle/an-intro-to-ai-fine-tuning-how-to-enhance-ai-models-ca1709c815",
      },
      {
        icon: () => null,
        value: "Landslide Detection",
        label: "Analyzing satellite images for environmental monitoring",
        color: "bg-purple-100 text-purple-600",
        iconsize: "w-4 h-4",
        link: "https://gps.careerlink.ai/circle/landslide-detection-analyzing-satellite-images-for-environmental-monitoring-4f9ffd6c58",
      },
    ],
  },
  showCareerChargePromo: true,
};

export default function HighSchoolersPage() {
  return <PersonaPage data={highSchoolData} />;
}
