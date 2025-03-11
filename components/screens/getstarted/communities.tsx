"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Check,
  ExternalLink,
  Users,
  Building,
  Briefcase,
  Brain,
  Loader,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { getAppConfigGroup } from "@/services/api/getService";
import { COMMUNITY_URL } from "@/consts";

type Organization = {
  name: string;
  domain: string;
};

export default function Communities() {
  const [appConfigGroup, setAppConfigGroup] = useState<Organization[] | null>(
    null
  );
  const [selectedOrg, setSelectedOrg] = useState<string>("");

  const handleOrgChange = (value: string): void => {
    setSelectedOrg(value);
  };

  useEffect(() => {
    getAppConfigGroup()
      .then((res) => setAppConfigGroup(res.data.results))
      .catch((error) => {
        console.error("Error fetching data", error);
      });
  }, []);

  return (
    <section className="py-16 bg-white">
      <div className="container px-4 mx-auto">
        <div className="grid gap-8 lg:grid-cols-3 max-w-6xl mx-auto">
          <div className="bg-white rounded-lg border border-slate-100 shadow-sm overflow-hidden transition-all duration-300 hover:shadow-md hover:border-pink-100 flex flex-col h-full">
            <div className="border-b border-slate-100 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-pink-50 p-2 rounded-full">
                  <Briefcase className="h-5 w-5 text-pink-500" />
                </div>
                <h3 className="text-xl font-medium text-slate-900">
                  General Career
                </h3>
              </div>
              <p className="text-slate-600 text-sm">
                Connect with professionals, access tools, and get support to
                build your career effectively.
              </p>
            </div>

            <div className="p-6 flex-grow">
              <h4 className="font-medium mb-4 text-slate-800">
                What You&apos;ll Get
              </h4>
              <ul className="space-y-3 mb-6">
                {[
                  "Resume Review & Feedback",
                  "Interview Preparation Sessions",
                  "Professional Networking Events",
                ].map((feature, index) => (
                  <li key={index} className="flex items-start gap-2.5">
                    <div className="rounded-full bg-pink-100 h-5 w-5 mt-0.5 flex items-center justify-center flex-shrink-0">
                      <Check className="h-3 w-3 text-pink-500" />
                    </div>
                    <span className="text-sm text-slate-600">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="px-6 pb-6 mt-auto">
              <Button
                className="w-full bg-pink-600 hover:bg-pink-700 text-white"
                asChild
              >
                <Link
                  href={COMMUNITY_URL}
                  target="_blank"
                  className="flex items-center"
                >
                  <Users className="mr-2 h-4 w-4" />
                  Join Career Community
                </Link>
              </Button>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-pink-200 shadow-sm overflow-hidden transition-all duration-300 hover:shadow-md flex flex-col h-full relative">
            <Badge className="absolute top-3 right-3 bg-pink-100 text-pink-600 hover:bg-pink-100">
              Popular
            </Badge>

            <div className="border-b border-slate-100 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-pink-50 p-2 rounded-full">
                  <Brain className="h-5 w-5 text-pink-500" />
                </div>
                <h3 className="text-xl font-medium text-slate-900">
                  AI Careers
                </h3>
              </div>
              <p className="text-slate-600 text-sm">
                The ultimate hub for AI enthusiasts to unite, learn, and lead
                the AI revolution.
              </p>
            </div>

            <div className="p-6 flex-grow">
              <h4 className="font-medium mb-4 text-slate-800">
                What You&apos;ll Get
              </h4>
              <ul className="space-y-3 mb-6">
                {[
                  "AI Learning Paths & Resources",
                  "AI Project Showcase & Feedback",
                  "AI Mentorship Program",
                ].map((feature, index) => (
                  <li key={index} className="flex items-start gap-2.5">
                    <div className="rounded-full bg-pink-100 h-5 w-5 mt-0.5 flex items-center justify-center flex-shrink-0">
                      <Check className="h-3 w-3 text-pink-500" />
                    </div>
                    <span className="text-sm text-slate-600">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="px-6 pb-6 mt-auto">
              <Button
                className="w-full bg-pink-600 hover:bg-pink-700 text-white"
                asChild
              >
                <Link
                  href="https://ai.careerlink.ai/"
                  target="_blank"
                  className="flex items-center"
                >
                  <Users className="mr-2 h-4 w-4" />
                  Join AI Community
                </Link>
              </Button>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-slate-100 shadow-sm overflow-hidden transition-all duration-300 hover:shadow-md hover:border-pink-100 flex flex-col h-full">
            <div className="border-b border-slate-100 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-pink-50 p-2 rounded-full">
                  <Building className="h-5 w-5 text-pink-500" />
                </div>
                <h3 className="text-xl font-medium text-slate-900">
                  Organizations
                </h3>
              </div>
              <p className="text-slate-600 text-sm">
                Access tailored career development resources specific to your
                organization.
              </p>
            </div>

            <div className="p-6 flex-grow">
              <div className="mb-6">
                <h4 className="font-medium mb-3 text-slate-800">
                  Select Your Organization
                </h4>
                <Select onValueChange={handleOrgChange} value={selectedOrg}>
                  <SelectTrigger className="w-full bg-white border-slate-200">
                    <SelectValue placeholder="Choose an organization" />
                  </SelectTrigger>
                  <SelectContent>
                    {appConfigGroup ? (
                      appConfigGroup.map((org) => (
                        <SelectItem key={org.domain} value={org.domain}>
                          {org.name}
                        </SelectItem>
                      ))
                    ) : (
                      <div className="flex items-center justify-center p-4">
                        <Loader className="h-4 w-4 text-pink-600 animate-spin" />
                      </div>
                    )}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <h4 className="font-medium mb-3 text-slate-800">
                  Organization Benefits
                </h4>
                <ul className="space-y-3">
                  {[
                    "Tailored resources specific to your organization",
                    "Connect with colleagues and mentors",
                    "Organization-specific career paths",
                  ].map((benefit, index) => (
                    <li key={index} className="flex items-start gap-2.5">
                      <div className="rounded-full bg-pink-100 h-5 w-5 mt-0.5 flex items-center justify-center flex-shrink-0">
                        <Check className="h-3 w-3 text-pink-500" />
                      </div>
                      <span className="text-sm text-slate-600">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="px-6 pb-6 mt-auto">
              {selectedOrg ? (
                <Button
                  className="w-full bg-pink-600 hover:bg-pink-700 text-white"
                  onClick={() =>
                    window.open("https://" + selectedOrg, "_blank")
                  }
                >
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Access Organization Portal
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
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
