// types/personaPage.ts
export interface Challenge {
  title: string;
  description: string;
}

export interface Solution {
  icon: string; // Icon name from lucide-react
  title: string;
  description: string;
}

export interface PersonaPageData {
  badge: {
    icon: string; // Icon name from lucide-react
    text: string;
  };
  hero: {
    title: string;
    highlightedText: string;
    subtitle: string;
  };
  image: {
    src: string;
    alt: string;
  };
  challenges: {
    title: string;
    highlightedText: string;
    subtitle: string;
    items: Challenge[];
  };
  solutions: {
    title: string;
    highlightedText: string;
    subtitle: string;
    items: Solution[];
  };
  showCareerChargePromo?: boolean;
}

// components/PersonaPage.tsx
import { Card, CardContent } from "@/components/ui/card";
import {
  GraduationCap,
  Target,
  Lightbulb,
  Quote,
  Users,
  Briefcase,
  TrendingUp,
  BookOpen,
  Zap,
  Award,
  Globe,
  Rocket,
  Edit,
  Code,
  Settings,
  File,
  DollarSign,
  Search,
} from "lucide-react";
import Image from "next/image";
import CareerChargePromo from "@/components/screens/careerChargePromo";

// Icon mapping for dynamic icon rendering
const iconMap = {
  "graduation-cap": GraduationCap,
  target: Target,
  lightbulb: Lightbulb,
  users: Users,
  briefcase: Briefcase,
  "trending-up": TrendingUp,
  "book-open": BookOpen,
  zap: Zap,
  award: Award,
  globe: Globe,
  rocket: Rocket,
  edit: Edit,
  code: Code,
  settings: Settings,
  "file-text": File,
  "dollar-sign": DollarSign,
  search: Search,
};

interface PersonaPageProps {
  data: PersonaPageData;
}

export default function PersonaPage({ data }: PersonaPageProps) {
  const BadgeIcon =
    iconMap[data.badge.icon as keyof typeof iconMap] || GraduationCap;

  return (
    <div className="min-h-screen">
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center px-4 py-2 bg-pink-100 rounded-full text-pink-700 text-sm font-medium mb-8">
              <BadgeIcon className="w-4 h-4 mr-2" />
              {data.badge.text}
            </div>
            <div className="relative inline-block">
              <Quote className="absolute -top-4 -left-4 w-8 h-8 text-pink-300" />
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-8 text-balance">
                {data.hero.title}{" "}
                <span className="text-pink-600">
                  {data.hero.highlightedText}
                </span>
              </h1>
              <Quote className="absolute -bottom-4 -right-4 w-8 h-8 text-pink-300 rotate-180" />
            </div>
            <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto text-pretty">
              {data.hero.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left Side - Challenges */}
            <div className="space-y-8">
              <div className="relative">
                <Image
                  src={data.image.src}
                  alt={data.image.alt}
                  width={600}
                  height={400}
                  className="rounded-2xl"
                />
              </div>
              <div className="text-center lg:text-left">
                <h2 className="text-4xl font-bold text-gray-900 mb-4">
                  <span className="text-pink-600">
                    {data.challenges.highlightedText}{" "}
                  </span>
                  {data.challenges.title}
                </h2>
                <p className="text-gray-600">{data.challenges.subtitle}</p>
              </div>

              <Card className="bg-white border border-pink-200 shadow-sm">
                <CardContent className="p-8">
                  <div className="space-y-6">
                    {data.challenges.items.map((challenge, index) => (
                      <div
                        key={index}
                        className="border-l-4 border-pink-400 pl-6"
                      >
                        <h3 className="font-bold text-gray-900 mb-2 text-lg">
                          {challenge.title}
                        </h3>
                        <p className="text-gray-600 leading-relaxed">
                          {challenge.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Side - Solutions */}
            <div className="space-y-8">
              <div className="text-center lg:text-left">
                <h2 className="text-4xl font-bold text-gray-900 mb-4">
                  <span className="text-pink-600">
                    {data.solutions.highlightedText}{" "}
                  </span>
                  {data.solutions.title}
                </h2>
                <p className="text-gray-600">{data.solutions.subtitle}</p>
              </div>

              <div className="space-y-6">
                {data.solutions.items.map((solution, index) => {
                  const SolutionIcon =
                    iconMap[solution.icon as keyof typeof iconMap] || Lightbulb;

                  return (
                    <Card
                      key={index}
                      className="bg-white border border-pink-200 shadow-sm hover:shadow-md transition-shadow"
                    >
                      <CardContent className="p-8">
                        <div className="flex items-center space-x-4 mb-4">
                          <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center">
                            <SolutionIcon className="h-6 w-6 text-pink-600" />
                          </div>
                          <h3 className="text-xl font-bold text-gray-900">
                            {solution.title}
                          </h3>
                        </div>
                        <p className="text-gray-600 leading-relaxed">
                          {solution.description}
                        </p>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {data.showCareerChargePromo !== false && <CareerChargePromo />}
    </div>
  );
}
