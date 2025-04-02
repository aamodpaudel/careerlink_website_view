"use client";

import type React from "react";

import { BookOpen, Compass, Lightbulb, Rocket } from "lucide-react";
import CareerTools from "../careerStagetools";
import { COMMUNITY_URL } from "@/consts";

const EarlyCareerToolsData = [
  {
    icon: <Compass className="h-6 w-6" />,
    title: "Career Navigator",
    description:
      "A personalized career exploration tool that helps early career professionals discover career advancement opportunities.",
    link: "https://gps.careerlink.ai/careergps/career-navigator-6d727c198e",
    color: "bg-pink-600",
  },
  {
    icon: <BookOpen className="h-6 w-6" />,
    title: "Skill Development Program",
    description:
      "Helps professionals improve their technical, soft, and leadership skills for career progression.",
    link: "https://gps.careerlink.ai/careergps/skill-development-program-658089e2fe",
    color: "bg-emerald-600",
  },
  {
    icon: <Lightbulb className="h-6 w-6" />,
    title: "Job Search Assistance",
    description:
      "Guides professionals through the job application process, from resume building to interview preparation.",
    link: "https://gps.careerlink.ai/careergps/job-search-assistance-d09ea5df76",
    color: "bg-amber-600",
  },
  {
    icon: <Rocket className="h-6 w-6" />,
    title: "Entrepreneurship Support",
    description:
      "Provides tools and resources to help aspiring entrepreneurs launch and grow their businesses.",
    link: "https://gps.careerlink.ai/careergps/entrepreneurship-support-bee33b1af1",
    color: "bg-indigo-600",
  },
];

export default function EarlyCareerTools() {
  return (
    <CareerTools
      tools={EarlyCareerToolsData}
      explore_tool_link={COMMUNITY_URL + "/careergps?career_stage=2"}
      career_stage="Early Career"
      description="Tools designed specifically to help early career professionals navigate job searches, skill development, and entrepreneurship."
    />
  );
}
