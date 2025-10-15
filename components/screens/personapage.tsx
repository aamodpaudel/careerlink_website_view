export interface Challenge {
  title: string;
  description: string;
}

export interface Solution {
  icon: string; // Icon name from lucide-react
  title: string;
  description: string;
}

export interface Stat {
  icon: React.ElementType; // React component
  value: string;
  label: string;
  color: string;
  iconsize: string;
  link?: string;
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
  stats?: {
    title: string;
    subtitle: string;
    items: Stat[];
  };
  showCareerChargePromo?: boolean;
}

import { Card, CardContent } from "@/components/ui/card";
import {
  GraduationCap,
  Target,
  Lightbulb,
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
      {/* Hero Section */}
      <section className="py-12 md:py-16 lg:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-2 bg-pink-100 rounded-full text-pink-700 text-sm font-medium mb-8">
              <BadgeIcon className="w-4 h-4 mr-2" />
              {data.badge.text}
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 xl:gap-20 items-start md:mb-12">
              {/* Left Side - Quote + Hero */}
              <div className="text-left order-2 xl:order-1 max-w-2xl mx-auto xl:mx-0">
                <div className="relative inline-block">
                  <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight text-balance mb-8">
                    {data.hero.title}{" "}
                    <span className="text-pink-600">
                      {data.hero.highlightedText}
                    </span>
                  </h1>
                </div>
                <p className="text-xl text-gray-600 leading-relaxed">
                  {data.hero.subtitle}
                </p>
              </div>

              {/* Right Side - Stats */}
              {data.stats && (
                <div className="relative order-1 xl:order-2 max-w-lg mx-auto xl:mx-0">
                  <div className="relative bg-gray-50 rounded-3xl p-6 md:p-8 border border-gray-200 transition-all duration-500">
                    <div className="rounded-3xl blur-xl -z-10" />

                    <div className="space-y-6">
                      <div className="text-left">
                        <p className="font-semibold text-gray-900 text-lg">
                          {data.stats.title}
                        </p>
                        <p className="text-sm text-gray-600">
                          {data.stats.subtitle}
                        </p>
                      </div>

                      <div className="grid grid-cols-1">
                        {data.stats.items.map((stat, index) => {
                          const StatContent = (
                            <>
                              <div
                                className={`w-8 h-8 flex items-center justify-center rounded-2xl ${
                                  [
                                    "bg-pink-100 text-pink-600",
                                    "bg-pink-200 text-pink-700",
                                    "bg-pink-300 text-pink-800",
                                  ][index % 3]
                                } group-hover:scale-110 transition-transform duration-300`}
                              >
                                {/* If icon is () => null, nothing will render, but the dot will show */}
                              </div>
                              <div className="flex-1 text-left">
                                <p className="text-lg font-medium text-gray-900">
                                  {stat.value}
                                </p>
                                <p className="text-sm font-normal text-gray-600">
                                  {stat.label}
                                </p>
                              </div>
                            </>
                          );

                          const baseClasses =
                            "flex items-center space-x-4 p-2 bg-white/60 rounded-2xl border border-gray-200/30 transition-all duration-300 group hover:bg-white/80";

                          if (stat.link) {
                            return (
                              <a
                                key={index}
                                href={stat.link}
                                className={`${baseClasses} cursor-pointer hover:shadow-sm`}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                {StatContent}
                              </a>
                            );
                          }

                          return (
                            <div key={index} className={baseClasses}>
                              {StatContent}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="md:py-16 lg:py-20">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left Side - Challenges */}
            <div className="space-y-8">
              <div className="relative">
                <Image
                  src={data.image.src || "/placeholder.svg"}
                  alt={data.image.alt}
                  width={600}
                  height={400}
                  className="rounded-2xl"
                />
              </div>
              <div className="text-center lg:text-left">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">
                  <span className="text-pink-600">
                    {data.challenges.highlightedText}{" "}
                  </span>
                  {data.challenges.title}
                </h2>
                <p className="text-gray-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                  {data.challenges.subtitle}
                </p>
              </div>

              <Card className="bg-white border border-pink-200 shadow-sm">
                <CardContent className="p-6 md:p-8">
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
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">
                  <span className="text-pink-600">
                    {data.solutions.highlightedText}{" "}
                  </span>
                  {data.solutions.title}
                </h2>
                <p className="text-gray-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                  {data.solutions.subtitle}
                </p>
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
                      <CardContent className="p-6 md:p-8">
                        <div className="flex items-center space-x-4 mb-4">
                          <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center">
                            <SolutionIcon className="h-6 w-6 text-pink-600" />
                          </div>
                          <h3 className="text-lg md:text-xl font-bold text-gray-900">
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
