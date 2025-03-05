"use client";

import type React from "react";

import { useState } from "react";
import Link from "next/link";
import {
  Check,
  ExternalLink,
  Users,
  Building,
  Briefcase,
  Brain,
  ArrowRight,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type Organization = {
  value: string;
  label: string;
};

const ORGANIZATIONS: Organization[] = [
  { value: "https://app.starscholars.org", label: "Star Scholars" },
  { value: "https://app.cosmicglobaltech.com", label: "Cosmic Global" },
];

export default function Communities() {
  const [selectedOrg, setSelectedOrg] = useState<string>("");

  const handleOrgChange = (value: string): void => {
    setSelectedOrg(value);
    window.open(value, "_blank");
  };

  return (
    <section className="py-16 bg-gradient-to-b from-white to-slate-50">
      <div className="container px-4 mx-auto">
        <div className="grid gap-8 md:grid-cols-3 max-w-6xl mx-auto">
          <CommunityCard
            icon={<Briefcase className="h-6 w-6" />}
            title="General Career"
            description="Connect with professionals, access tools, and get support to build your career effectively."
            color="bg-pink-600"
            features={[
              "Resume Review & Feedback",
              "Interview Preparation Sessions",
              "Professional Networking Events",
            ]}
            ctaLink="https://community.careerlink.ai/"
            ctaText="Join Career Community"
            featured={true}
          />

          <CommunityCard
            icon={<Brain className="h-6 w-6" />}
            title="AI Careers"
            description="The ultimate hub for AI enthusiasts to unite, learn, and lead the AI revolution."
            color="bg-pink-600"
            features={[
              "AI Learning Paths & Resources",
              "AI Project Showcase & Feedback",
              "AI Mentorship Program",
            ]}
            ctaLink="https://ai.careerlink.ai/"
            ctaText="Join AI Community"
            featured={true}
          />

          <Card className="border border-slate-200 shadow-sm overflow-hidden flex flex-col transition-all duration-300 hover:shadow-md hover:border-slate-300 group">
            <CardHeader
              className={cn(
                "p-0",
                "bg-gradient-to-br from-emerald-500 to-teal-600 text-white"
              )}
            >
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-white/20 p-2 rounded-lg">
                    <Building className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold">Organizations</h3>
                </div>
                <p className="text-white/90 text-sm">
                  Access tailored career development resources specific to your
                  organization.
                </p>
              </div>
            </CardHeader>

            <CardContent className="flex-grow pt-6">
              <div className="space-y-5">
                <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                  <h4 className="font-medium mb-3 text-slate-800 flex items-center">
                    <span className="bg-emerald-100 text-emerald-700 w-6 h-6 rounded-full inline-flex items-center justify-center mr-2 text-xs">
                      1
                    </span>
                    Select Your Organization
                  </h4>
                  <Select onValueChange={handleOrgChange} value={selectedOrg}>
                    <SelectTrigger className="w-full bg-white">
                      <SelectValue placeholder="Choose an organization" />
                    </SelectTrigger>
                    <SelectContent>
                      {ORGANIZATIONS.map((org) => (
                        <SelectItem key={org.value} value={org.value}>
                          {org.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                  <h4 className="font-medium mb-3 text-slate-800 flex items-center">
                    <span className="bg-emerald-100 text-emerald-700 w-6 h-6 rounded-full inline-flex items-center justify-center mr-2 text-xs">
                      2
                    </span>
                    Organization Benefits
                  </h4>
                  <ul className="space-y-2.5">
                    {[
                      "Tailored resources specific to your organization",
                      "Connect with colleagues and mentors",
                      "Organization-specific career paths",
                    ].map((benefit, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <div className="rounded-full bg-emerald-500 h-5 w-5 mt-0.5 flex items-center justify-center flex-shrink-0">
                          <Check className="h-3 w-3 text-white" />
                        </div>
                        <span className="text-sm text-slate-600">
                          {benefit}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>

            <CardFooter className="pt-0 pb-6 px-6">
              {selectedOrg ? (
                <Button
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white group-hover:shadow-md transition-all"
                  onClick={() => window.open(selectedOrg, "_blank")}
                >
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Access Organization Portal
                  <ArrowRight className="ml-2 h-4 w-4 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                </Button>
              ) : (
                <Button
                  variant="outline"
                  className="w-full border-slate-200 text-slate-600 hover:bg-slate-50"
                  disabled
                >
                  Select an organization above
                </Button>
              )}
            </CardFooter>
          </Card>
        </div>
      </div>
    </section>
  );
}

interface CommunityCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
  features: string[];
  ctaLink: string;
  ctaText: string;
  featured?: boolean;
}

function CommunityCard({
  icon,
  title,
  description,
  color,
  features,
  ctaLink,
  ctaText,
  featured = false,
}: CommunityCardProps) {
  return (
    <Card
      className={cn(
        "border border-slate-200 shadow-sm overflow-hidden flex flex-col h-full transition-all duration-300 hover:shadow-md hover:border-slate-300 group",
        featured && "border-slate-300 shadow-md"
      )}
    >
      <CardHeader className={cn("p-0", color, "text-white relative")}>
        {featured && (
          <Badge className="absolute top-3 right-3 bg-white/90 text-pink-600 hover:bg-white">
            Popular
          </Badge>
        )}
        <div className="p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-white/20 p-2 rounded-lg">{icon}</div>
            <h3 className="text-xl font-bold">{title}</h3>
          </div>
          <p className="text-white/90 text-sm">{description}</p>
        </div>
      </CardHeader>

      <CardContent className="pt-6 flex-grow">
        <h4 className="font-medium mb-4 text-slate-800 flex items-center">
          <span className="bg-pink-100 text-pink-700 w-6 h-6 rounded-full inline-flex items-center justify-center mr-2 text-xs">
            <Check className="h-3 w-3" />
          </span>
          What You&apos;ll Get
        </h4>
        <ul className="space-y-3">
          {features.map((feature, index) => (
            <li
              key={index}
              className="flex items-start gap-2.5 group pl-2 border-l-2 border-transparent hover:border-indigo-200 transition-colors"
            >
              <div
                className={cn(
                  "rounded-full h-5 w-5 mt-0.5 flex items-center justify-center flex-shrink-0",
                  "bg-pink-500"
                )}
              >
                <Check className="h-3 w-3 text-white" />
              </div>
              <span className="text-slate-600">{feature}</span>
            </li>
          ))}
        </ul>
      </CardContent>

      <CardFooter className="pt-0 pb-6 px-6">
        <Button
          className={cn(
            "w-full group-hover:shadow-md transition-all",
            "bg-pink-600 hover:bg-pink-700 text-white"
          )}
          asChild
        >
          <Link href={ctaLink} target="_blank" className="flex items-center">
            <Users className="mr-2 h-4 w-4" />
            {ctaText}
            <ArrowRight className="ml-2 h-4 w-4 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
