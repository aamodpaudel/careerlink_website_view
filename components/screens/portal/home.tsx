"use client";

import type React from "react";
import Link from "next/link";
import {
  Check,
  Users,
  Briefcase,
  Brain,
  Calendar,
  Building2,
  BookOpen,
  Search,
  Compass,
  RefreshCw,
  Bot,
  FileText,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CAREER_GPS_URL, COMMUNITY_URL } from "@/consts";
import CareerChargePromo from "@/components/screens/careerChargePromo";
import { UserPreferences } from "./career-questionare";

type CommunityFeature = string;

interface Community {
  id: string;
  icon: keyof typeof iconMap;
  title: string;
  description: string;
  features: CommunityFeature[];
  buttonText: string;
  buttonLink: string;
  isPopular?: boolean;
  priority?: number;
}

interface QuickAction {
  icon: keyof typeof iconMap;
  title: string;
  description: string;
  href: string;
}

const iconMap = {
  Briefcase: Briefcase,
  Brain: Brain,
  Calendar: Calendar,
  Building2: Building2,
  BookOpen: BookOpen,
  Search: Search,
  Users: Users,
  Check: Check,
  Compass: Compass,
  RefreshCw: RefreshCw,
  Bot: Bot,
  FileText: FileText,
};

const communitiesData: Community[] = [
  {
    id: "aiGPS",
    icon: "Compass",
    title: "CareerGPS",
    description:
      "Specialized career guidance for AI professionals and enthusiasts.",
    features: [
      "Personalized AI-driven career guidance",
      "Roadmap to essential AI skills",
      "Actionable steps to future-proof your career",
    ],
    buttonText: "Join AI CareerGPS",
    buttonLink: CAREER_GPS_URL,
    priority: 0,
  },
  {
    id: "ai",
    icon: "Brain",
    title: "AI Circle",
    description:
      "The ultimate hub for AI enthusiasts to unite, learn, and lead the AI revolution.",
    features: [
      "Find like-minded AI learners",
      "Learn from peers with complementary skills",
      "Collaborate on real-world AI projects",
    ],
    buttonText: "Join AI Circle",
    buttonLink: COMMUNITY_URL,
    isPopular: true,
    priority: 0,
  },
  {
    id: "aiEvents",
    icon: "Calendar",
    title: "AI Events",
    description:
      "Discover and participate in AI-focused events, workshops, and conferences.",
    features: [
      "Connect with AI industry leaders",
      "Hands-on workshops and hackathons",
      "Stay updated with the latest AI trends",
    ],
    buttonText: "Explore AI Events",
    buttonLink: "/events",
    priority: 2,
  },
  {
    id: "aiResources",
    icon: "BookOpen",
    title: "AI Resources",
    description:
      "Access curated learning materials, tutorials, and tools for AI development.",
    features: [
      "Curated learning paths for all skill levels",
      "Practical tutorials and code examples",
      "Tools and frameworks recommendations",
    ],
    buttonText: "Browse AI Resources",
    buttonLink: "/resources",
    priority: 3,
  },
];

const quickActionsData: QuickAction[] = [
  // {
  //   icon: "Calendar",
  //   title: "I am attending an event",
  //   description: "Sign up for an upcoming event",
  //   href: "/events",
  // },
  // {
  //   icon: "BookOpen",
  //   title: "I am looking for resources",
  //   description: "Browse career development resources",
  //   href: "/resources",
  // },
  {
    icon: "Bot",
    title: "Career Agents",
    description: "Get personalized career guidance from AI agents",
    href: "/careeragents",
  },
  {
    icon: "Building2",
    title: "Sign in as Organization",
    description: "Access your organization dashboard",
    href: "/portal/organization",
  },
];

interface HomeProps {
  userPreferences: UserPreferences | null;
  onResetPreferences: () => void;
}

export default function Home({
  userPreferences,
  onResetPreferences,
}: HomeProps) {
  // // Sort communities based on user preferences
  // const sortedCommunities = [...communitiesData].sort((a, b) => {
  //   if (!userPreferences) return 0;

  //   // Prioritize AI-related communities based on user's priorities
  //   const aiPriority = userPreferences.priorities.findIndex(
  //     (priority) =>
  //       priority.includes("Learn essential AI skills") ||
  //       priority.includes("AI will change my career")
  //   );

  //   const isAIFocused = aiPriority >= 0 && aiPriority < 2; // If AI is in top 2 priorities

  //   if (isAIFocused) {
  //     if (a.id === "aiGPS") return -1;
  //     if (b.id === "aiGPS") return 1;
  //     if (a.id === "ai") return -1;
  //     if (b.id === "ai") return 1;
  //   }

  //   return (a.priority || 99) - (b.priority || 99);
  // });

  // // Determine if AI should be highlighted based on user preferences
  // const highlightAI = userPreferences?.priorities.some(
  //   (priority) =>
  //     priority.includes("Learn essential AI skills") ||
  //     priority.includes("AI will change my career")
  // );

  return (
    <div className="min-h-screen">
      <main className="container mx-auto px-4 md:px-6">
        <section className="pt-12 md:pt-16 pb-8" id="communities">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
              Take a big <span className="text-pink-600">Step</span> in your{" "}
              <span className="text-pink-600">Career </span>
              with Careerlink
            </h1>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Which of the following are you interested in?
            </p>

            {userPreferences && (
              <div className="mt-4">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onResetPreferences}
                  className="text-xs"
                >
                  <RefreshCw className="h-3 w-3 mr-1" />
                  Update Preferences
                </Button>
              </div>
            )}
            {/* {userPreferences && (
              <section className="container px-4 mx-auto">
                <div className="max-w-2xl mx-auto bg-slate-50 rounded-lg p-3 border border-slate-100 md:text-center">
                  <p className="text-slate-600 text-sm mb-1 ">
                    Based on your profile as a{" "}
                    <span className="font-medium">
                      {userPreferences.careerStage === "high_school" &&
                        "High School Student"}
                      {userPreferences.careerStage === "college" &&
                        "College Student"}
                      {userPreferences.careerStage === "early_career" &&
                        "Early Career Professional"}
                      {userPreferences.careerStage === "mid_career" &&
                        "Mid Career Professional"}
                      {userPreferences.careerStage ===
                        "advanced_professional" && "Advanced Professional"}
                    </span>
                    {highlightAI && (
                      <span> with an interest in AI technologies</span>
                    )}
                    , we&apos;ve customized your experience.
                  </p>
                  <div className="text-sm text-slate-600 ">
                    <p>
                      We recommend you explore{" "}
                      <span className="font-medium text-pink-600">
                        {highlightAI ? "AI Circle" : "Career Circle"}
                        AI Circle
                      </span>{" "}
                      and{" "}
                      <span className="font-medium text-pink-600">
                        {highlightAI ? "AI CareerGPS" : "CareerGPS"}
                        CareerGPS
                      </span>{" "}
                      to help you achieve your goals.
                    </p>
                  </div>
                </div>
              </section>
            )} */}
          </div>
        </section>

        <section className="px-4 mx-auto my-12 pb-12">
          <div className="grid gap-6 md:gap-8 md:grid-cols-2 xl:grid-cols-4 max-w-8xl mx-auto">
            {communitiesData.map((community) => {
              const IconComponent = iconMap[community.icon];
              const isHighlighted = true;
              // (highlightAI &&
              //   (community.id === "ai" || community.id === "aiGPS")) ||
              // (!highlightAI &&
              //   (community.id === "general" || community.id === "careerGPS"));

              return (
                <div
                  key={community.id}
                  className={`bg-white rounded-xl border ${
                    isHighlighted ? "border-pink-200" : "border-slate-100"
                  } shadow-sm overflow-hidden transition-all duration-300 hover:shadow-md ${
                    isHighlighted
                      ? "ring-2 ring-pink-100"
                      : "hover:border-pink-100"
                  } flex flex-col h-full ${
                    community.isPopular || isHighlighted ? "relative" : ""
                  }`}
                >
                  {community.isPopular && (
                    <Badge className="absolute top-3 right-3 bg-pink-100 text-pink-600 hover:bg-pink-100">
                      Popular
                    </Badge>
                  )}

                  {/* {isHighlighted && !community.isPopular && (
                    <Badge className="absolute top-3 right-3 bg-amber-100 text-amber-600 hover:bg-amber-100">
                      Recommended
                    </Badge>
                  )} */}

                  <div className="border-b border-slate-100 p-4 md:p-6">
                    <div className="flex items-center gap-3 mb-3 md:mb-4">
                      <div
                        className={`${
                          isHighlighted ? "bg-pink-50" : "bg-slate-50"
                        } p-2 rounded-full`}
                      >
                        <IconComponent
                          className={`h-5 w-5 ${
                            isHighlighted ? "text-pink-500" : "text-slate-500"
                          }`}
                        />
                      </div>
                      <h3 className="text-lg md:text-xl font-medium text-slate-900">
                        {community.title}
                      </h3>
                    </div>
                    <p className="text-slate-600 text-xs md:text-sm">
                      {community.description}
                    </p>
                  </div>

                  <div className="p-4 md:p-6 flex-grow">
                    <h4 className="font-medium mb-3 md:mb-4 text-slate-800">
                      What You&apos;ll Get
                    </h4>
                    <ul className="space-y-2 md:space-y-3 mb-6">
                      {community.features.map((feature, index) => (
                        <li key={index} className="flex items-start gap-2.5">
                          <div
                            className={`rounded-full ${
                              isHighlighted ? "bg-pink-100" : "bg-slate-100"
                            } h-5 w-5 mt-0.5 flex items-center justify-center flex-shrink-0`}
                          >
                            <Check
                              className={`h-3 w-3 ${
                                isHighlighted
                                  ? "text-pink-500"
                                  : "text-slate-500"
                              }`}
                            />
                          </div>
                          <span className="text-xs md:text-sm text-slate-600">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="px-4 md:px-6 pb-4 md:pb-6 mt-auto">
                    <Button
                      className={`w-full ${
                        isHighlighted
                          ? "bg-pink-600 hover:bg-pink-700"
                          : "bg-slate-600 hover:bg-slate-700"
                      } text-white`}
                      asChild
                    >
                      <Link
                        href={community.buttonLink}
                        className="flex items-center justify-center"
                      >
                        <Users className="mr-2 h-4 w-4" />
                        {community.buttonText}
                      </Link>
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="mb-16">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2 md:mb-3">
                Quick <span className="text-pink-600">Actions</span>
              </h2>
              <p className="text-slate-600 max-w-2xl mx-auto text-sm md:text-base">
                Get started with these quick actions
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
              {quickActionsData.map((action, index) => {
                const IconComponent = iconMap[action.icon];
                return (
                  <QuickActionCard
                    key={index}
                    icon={<IconComponent className="h-5 w-5 text-pink-500" />}
                    title={action.title}
                    description={action.description}
                    href={action.href}
                  />
                );
              })}
            </div>
          </div>
        </section>
        <CareerChargePromo />
      </main>
    </div>
  );
}

function QuickActionCard({
  icon,
  title,
  description,
  href,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  href: string;
}) {
  return (
    <Link href={href} className="block group">
      <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5 h-full transition-all duration-300 hover:shadow-md hover:border-pink-100 group-hover:translate-y-[-2px]">
        <div className="bg-pink-50 p-2.5 rounded-full w-fit mb-4">{icon}</div>
        <h3 className="font-medium text-slate-900 mb-1 group-hover:text-pink-600 transition-colors">
          {title}
        </h3>
        <p className="text-slate-600 text-xs">{description}</p>
      </div>
    </Link>
  );
}
