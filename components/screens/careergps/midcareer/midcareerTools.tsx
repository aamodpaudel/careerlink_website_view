"use client";

import type React from "react";

import { Briefcase, Award, Brain, Rocket } from "lucide-react";
import CareerTools from "../careerStagetools";
import { COMMUNITY_URL } from "@/consts";

const MidCareerToolsData = [
  {
    icon: <Briefcase className="h-6 w-6" />,
    title: "Executive Career Navigator",
    description:
      "A strategic career planning tool designed for mid-career professionals seeking leadership roles and career transitions.",
    link: "https://gps.careerlink.ai/careergps/executive-career-navigator-6d727c198e",
    color: "bg-pink-600",
  },
  {
    icon: <Award className="h-6 w-6" />,
    title: "Leadership Development Program",
    description:
      "Advanced leadership training for mid-career professionals to enhance decision-making, team management, and strategic thinking.",
    link: "https://gps.careerlink.ai/careergps/leadership-development-program-658089e2fe",
    color: "bg-emerald-600",
  },
  {
    icon: <Brain className="h-6 w-6" />,
    title: "AI & Automation Mastery",
    description:
      "Empowers professionals to integrate AI and automation into their careers, improving efficiency and innovation.",
    link: "https://gps.careerlink.ai/careergps/ai-automation-mastery-d09ea5df76",
    color: "bg-amber-600",
  },
  {
    icon: <Rocket className="h-6 w-6" />,
    title: "Innovation & Entrepreneurship Hub",
    description:
      "Resources and mentorship for mid-career professionals looking to launch startups or drive innovation within organizations.",
    link: "https://gps.careerlink.ai/careergps/innovation-entrepreneurship-hub-bee33b1af1",
    color: "bg-indigo-600",
  },
];

export default function MidCareerTools() {
  return (
    <CareerTools
      tools={MidCareerToolsData}
      explore_tool_link={COMMUNITY_URL + "/careergps?career_stage=3"}
      career_stage="Mid-Career"
      description="Tools designed specifically to help mid-career professionals navigate leadership growth, AI skills development, and entrepreneurship."
    />
  );
}
