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
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {CAREER_GPS_URL, COMMUNITY_URL } from "@/consts";
import CareerChargePromo from "@/components/screens/careerChargePromo";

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
};

const communitiesData: Community[] = [
  {
    id: "careerGPS",
    icon: "Compass",
    title: "Career GPS",
    description:
      "Navigate your career journey with personalized guidance and support.",
    features: [
      "Career Assessment & Goal Setting",
      "Career Planning Workshops",
      "1:1 Career Coaching Sessions",
    ],
    buttonText: "Get Started",
    buttonLink: CAREER_GPS_URL,
  },
  {
    id: "general",
    icon: "Briefcase",
    title: "Career Circle",
    description:
      "Connect with professionals, access tools, and get support to build your career effectively.",
    features: [
      "Resume Review & Feedback",
      "Interview Preparation Sessions",
      "Professional Networking Events",
    ],
    buttonText: "Join Career Community",
    buttonLink: COMMUNITY_URL,
  },
  {
    id: "ai",
    icon: "Brain",
    title: "AI Circle",
    description:
      "The ultimate hub for AI enthusiasts to unite, learn, and lead the AI revolution.",
    features: [
      "AI Learning Paths & Resources",
      "AI Project Showcase & Feedback",
      "AI Mentorship Program",
    ],
    buttonText: "Join AI Community",
    buttonLink: "https://ai.careerlink.ai/",
    isPopular: true,
  },
];

const quickActionsData: QuickAction[] = [
  {
    icon: "Calendar",
    title: "I am attending an event",
    description: "Sign up for an upcoming event",
    href: "/events",
  },
  {
    icon: "Building2",
    title: "I have an organization account",
    description: "Access your organization dashboard",
    href: "/portal/organization",
  },
  {
    icon: "BookOpen",
    title: "Resources",
    description: "Browse career development resources",
    href: "#",
  },
  {
    icon: "Search",
    title: "Jobs",
    description: "Explore job opportunities",
    href: "#",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <main className="container mx-auto px-4 md:px-6">
        <section className="py-12 md:py-16" id="communities">
          <div className="max-w-4xl mx-auto text-center space-y-4 ">
            <div className="inline-block px-4 py-1.5 mb-4 rounded-full bg-amber-50">
              <span className="text-sm font-medium text-amber-600">
                Your Professional Growth Platform
              </span>
            </div>
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
              Your <span className="text-pink-600">Career Journey </span>
              Starts Here
            </h1>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              One portal connecting you to all the resources you need to excel
              professionally
            </p>
          </div>
        </section>

        <section className="container px-4 mx-auto mb-12 md:mb-20">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2 md:mb-3">
              Career <span className="text-pink-600">Communities</span>
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto text-sm md:text-base">
              Join specialized communities to accelerate your career growth
            </p>
          </div>

          <div className="grid gap-6 md:gap-8 md:grid-cols-3 max-w-6xl mx-auto">
            {communitiesData.map((community) => {
              const IconComponent = iconMap[community.icon];
              return (
                <div
                  key={community.id}
                  className={`bg-white rounded-xl border ${
                    community.isPopular ? "border-pink-200" : "border-slate-100"
                  } shadow-sm overflow-hidden transition-all duration-300 hover:shadow-md ${
                    community.isPopular ? "" : "hover:border-pink-100"
                  } flex flex-col h-full ${
                    community.isPopular ? "relative" : ""
                  }`}
                >
                  {community.isPopular && (
                    <Badge className="absolute top-3 right-3 bg-pink-100 text-pink-600 hover:bg-pink-100">
                      Popular
                    </Badge>
                  )}

                  <div className="border-b border-slate-100 p-4 md:p-6">
                    <div className="flex items-center gap-3 mb-3 md:mb-4">
                      <div className="bg-pink-50 p-2 rounded-full">
                        <IconComponent className="h-5 w-5 text-pink-500" />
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
                          <div className="rounded-full bg-pink-100 h-5 w-5 mt-0.5 flex items-center justify-center flex-shrink-0">
                            <Check className="h-3 w-3 text-pink-500" />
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
                      className="w-full bg-pink-600 hover:bg-pink-700 text-white"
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

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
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
