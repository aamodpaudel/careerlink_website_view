"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Check,
  ExternalLink,
  Users,
  Building,
  Briefcase,
  Brain,
  Loader,
  Search,
  X,
  GraduationCap,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getAppConfigGroup } from "@/services/api/getService";
import { COMMUNITY_URL } from "@/consts";

type Organization = {
  name: string;
  domain: string;
  logo: string;
  group_type: "organization" | "institution";
};

export default function Communities() {
  const [appConfigGroup, setAppConfigGroup] = useState<Organization[] | null>(
    null
  );
  const [selectedOrg, setSelectedOrg] = useState<string>("");
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [filteredOrgs, setFilteredOrgs] = useState<Organization[]>([]);
  const [showResults, setShowResults] = useState<boolean>(false);

  const handleSearch = (term: string) => {
    setSearchTerm(term);

    if (!appConfigGroup || term.trim() === "") {
      setFilteredOrgs([]);
      setShowResults(false);
      return;
    }

    const filtered = appConfigGroup.filter(
      (org) =>
        org.name.toLowerCase().includes(term.toLowerCase()) ||
        org.domain.toLowerCase().includes(term.toLowerCase())
    );

    setFilteredOrgs(filtered);
    setShowResults(true);
  };

  const selectOrganization = (domain: string) => {
    setSelectedOrg(domain);
    setShowResults(false);
  };

  const clearSearch = () => {
    setSearchTerm("");
    setFilteredOrgs([]);
    setShowResults(false);
  };

  const getGroupTypeIcon = (type: "organization" | "institution") => {
    return type === "organization" ? (
      <Building className="h-4 w-4 text-pink-500" />
    ) : (
      <GraduationCap className="h-4 w-4 text-blue-500" />
    );
  };

  const getGroupTypeBadge = (type: "organization" | "institution") => {
    return type === "organization" ? (
      <Badge className="bg-pink-50 text-pink-600 hover:bg-pink-50">
        Organization
      </Badge>
    ) : (
      <Badge className="bg-blue-50 text-blue-600 hover:bg-blue-50">
        Institution
      </Badge>
    );
  };

  useEffect(() => {
    getAppConfigGroup()
      .then((res) => setAppConfigGroup(res.data.results))
      .catch((error) => {
        console.error("Error fetching data", error);
      });
  }, []);

  return (
    <div className="py-8 md:py-16 bg-white">
      <section className="container px-4 mx-auto mb-12 md:mb-20">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2 md:mb-3">
            Career <span className="text-pink-600">Communities</span>
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-sm md:text-base">
            Join specialized communities to accelerate your career growth
          </p>
        </div>

        <div className="grid gap-6 md:gap-8 md:grid-cols-2 max-w-4xl mx-auto">
          <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden transition-all duration-300 hover:shadow-md hover:border-pink-100 flex flex-col h-full">
            <div className="border-b border-slate-100 p-4 md:p-6">
              <div className="flex items-center gap-3 mb-3 md:mb-4">
                <div className="bg-pink-50 p-2 rounded-full">
                  <Briefcase className="h-5 w-5 text-pink-500" />
                </div>
                <h3 className="text-lg md:text-xl font-medium text-slate-900">
                  General Career
                </h3>
              </div>
              <p className="text-slate-600 text-xs md:text-sm">
                Connect with professionals, access tools, and get support to
                build your career effectively.
              </p>
            </div>

            <div className="p-4 md:p-6 flex-grow">
              <h4 className="font-medium mb-3 md:mb-4 text-slate-800">
                What You&apos;ll Get
              </h4>
              <ul className="space-y-2 md:space-y-3 mb-6">
                {[
                  "Resume Review & Feedback",
                  "Interview Preparation Sessions",
                  "Professional Networking Events",
                ].map((feature, index) => (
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
                  href={COMMUNITY_URL}
                  target="_blank"
                  className="flex items-center justify-center"
                >
                  <Users className="mr-2 h-4 w-4" />
                  Join Career Community
                </Link>
              </Button>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-pink-200 shadow-sm overflow-hidden transition-all duration-300 hover:shadow-md flex flex-col h-full relative">
            <Badge className="absolute top-3 right-3 bg-pink-100 text-pink-600 hover:bg-pink-100">
              Popular
            </Badge>

            <div className="border-b border-slate-100 p-4 md:p-6">
              <div className="flex items-center gap-3 mb-3 md:mb-4">
                <div className="bg-pink-50 p-2 rounded-full">
                  <Brain className="h-5 w-5 text-pink-500" />
                </div>
                <h3 className="text-lg md:text-xl font-medium text-slate-900">
                  AI Careers
                </h3>
              </div>
              <p className="text-slate-600 text-xs md:text-sm">
                The ultimate hub for AI enthusiasts to unite, learn, and lead
                the AI revolution.
              </p>
            </div>

            <div className="p-4 md:p-6 flex-grow">
              <h4 className="font-medium mb-3 md:mb-4 text-slate-800">
                What You&apos;ll Get
              </h4>
              <ul className="space-y-2 md:space-y-3 mb-6">
                {[
                  "AI Learning Paths & Resources",
                  "AI Project Showcase & Feedback",
                  "AI Mentorship Program",
                ].map((feature, index) => (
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
                  href="https://ai.careerlink.ai/"
                  target="_blank"
                  className="flex items-center justify-center"
                >
                  <Users className="mr-2 h-4 w-4" />
                  Join AI Community
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="container px-4 mx-auto" id="organizations">
        <div className="text-center mb-6 md:mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-pink-600 mb-2 md:mb-3">
            Organization <span className="text-slate-900">Portal</span>
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-sm md:text-base">
            Portal to access resources and tools specific to your organization
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden transition-all duration-300 flex flex-col">
            <div className="border-b border-slate-100 p-4 md:p-6 bg-white">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4 md:mb-6">
                <div className="flex items-center gap-3">
                  <div className="bg-pink-100 p-2 rounded-full">
                    <Building className="h-5 w-5 text-pink-600" />
                  </div>
                  <h3 className="text-lg md:text-xl font-medium text-slate-900">
                    Find Your Organization
                  </h3>
                </div>
                <div className="flex gap-2">
                  {appConfigGroup && (
                    <Badge className="bg-pink-50 text-pink-600 hover:bg-pink-50">
                      Total: {appConfigGroup.length}
                    </Badge>
                  )}
                </div>
              </div>

              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  type="text"
                  placeholder="Search by organization name..."
                  value={searchTerm}
                  onChange={(e) => handleSearch(e.target.value)}
                  className="w-full p-2  pl-10 pr-10 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent shadow-sm text-slate-900"
                />
                {searchTerm && (
                  <button
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                    onClick={clearSearch}
                  >
                    <X className="h-5 w-5 text-slate-400 hover:text-slate-600" />
                  </button>
                )}

                {showResults && filteredOrgs.length > 0 && (
                  <div className="absolute z-10 mt-1 w-full bg-white rounded-lg border border-slate-200 shadow-lg max-h-60 overflow-auto">
                    <ul>
                      {filteredOrgs.map((org) => (
                        <li key={org.domain}>
                          <button
                            className="w-full text-left px-4 py-3 hover:bg-slate-50 flex items-center justify-between group"
                            onClick={() => selectOrganization(org.domain)}
                          >
                            <div className="flex items-center">
                              {org.logo ? (
                                <div className="h-10 w-10 mr-3 rounded overflow-hidden flex-shrink-0 bg-white flex items-center justify-center">
                                  <Image
                                    src={org.logo || "/placeholder.svg"}
                                    alt={org.name}
                                    width={40}
                                    height={40}
                                    className="max-h-8 w-auto object-contain"
                                  />
                                </div>
                              ) : (
                                <div className="h-10 w-10 mr-3 rounded-full bg-slate-100 flex items-center justify-center">
                                  {getGroupTypeIcon(org.group_type)}
                                </div>
                              )}
                              <span className="font-medium text-slate-800">
                                {org.name}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-xs text-slate-500 group-hover:text-pink-500 hidden sm:inline">
                                {org.domain}
                              </span>
                              {getGroupTypeBadge(org.group_type)}
                            </div>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {showResults && filteredOrgs.length === 0 && searchTerm && (
                  <div className="absolute z-10 mt-1 w-full bg-white rounded-lg border border-slate-200 shadow-lg p-4 text-center">
                    <p className="text-slate-600">
                      No organizations found matching &quot;{searchTerm}&quot;
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="p-4 md:p-6">
              <div className="mb-6">
                <h4 className="font-medium mb-3 text-slate-800 flex items-center">
                  <span>Featured Organizations</span>
                </h4>
                <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 gap-3">
                  {appConfigGroup ? (
                    appConfigGroup.slice(0, 6).map((org) => (
                      <button
                        key={org.domain}
                        className={`p-3 text-sm rounded-lg transition-all hover:cursor-pointer ${
                          selectedOrg === org.domain
                            ? "bg-pink-50 text-pink-700 border border-pink-200"
                            : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
                        }`}
                        onClick={() => selectOrganization(org.domain)}
                      >
                        <div className="flex flex-col items-center">
                          {org.logo ? (
                            <div className="h-16 w-full mb-3 flex items-center justify-center">
                              <Image
                                src={org.logo}
                                alt={org.name}
                                width={128}
                                height={64}
                                className="h-10 w-full object-contain"
                              />
                            </div>
                          ) : (
                            <div className="mb-3">
                              {org.group_type === "organization" ? (
                                <Building className="h-10 w-10 text-pink-500" />
                              ) : (
                                <GraduationCap className="h-10 w-10 text-blue-500" />
                              )}
                            </div>
                          )}
                          <span className="text-center line-clamp-2">
                            {org.name}
                          </span>
                        </div>
                      </button>
                    ))
                  ) : (
                    <div className="col-span-full flex items-center justify-center p-4 bg-white rounded-lg border border-slate-200">
                      <Loader className="h-4 w-4 text-pink-600 animate-spin mr-2" />
                      <span className="text-slate-600">
                        Loading organizations...
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {selectedOrg && appConfigGroup && (
                <div className="mb-6 bg-white p-4 rounded-lg border border-slate-200">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-medium text-slate-800">
                      Selected Organization
                    </h4>
                    <Badge className="bg-green-100 text-green-700">
                      Active
                    </Badge>
                  </div>

                  {(() => {
                    const org = appConfigGroup.find(
                      (o) => o.domain === selectedOrg
                    );
                    if (!org) return null;

                    return (
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div className="flex items-center">
                          {org.logo ? (
                            <div className="h-16 w-16 mr-4 rounded overflow-hidden bg-white flex items-center justify-center">
                              <Image
                                src={org.logo}
                                alt={org.name}
                                width={64}
                                height={64}
                                className="max-h-14 w-auto object-contain"
                              />
                            </div>
                          ) : (
                            <div className="h-14 w-14 mr-4 rounded-full bg-slate-100 flex items-center justify-center">
                              {org.group_type === "organization" ? (
                                <Building className="h-8 w-8 text-pink-500" />
                              ) : (
                                <GraduationCap className="h-8 w-8 text-blue-500" />
                              )}
                            </div>
                          )}
                          <div>
                            <p className="font-medium text-slate-900">
                              {org.name}
                            </p>
                            <div className="flex items-center gap-2 flex-wrap">
                              <p className="text-sm text-slate-500">
                                {org.domain}
                              </p>
                              {getGroupTypeBadge(org.group_type)}
                            </div>
                          </div>
                        </div>
                        <Button
                          size="sm"
                          className="bg-pink-600 hover:bg-pink-700 text-white w-full sm:w-auto hover:cursor-pointer"
                          onClick={() =>
                            window.open("https://" + selectedOrg, "_blank")
                          }
                        >
                          <ExternalLink className="mr-1 h-3 w-3" />
                          Access
                        </Button>
                      </div>
                    );
                  })()}
                </div>
              )}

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
                      <span className="text-xs md:text-sm text-slate-600">
                        {benefit}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
