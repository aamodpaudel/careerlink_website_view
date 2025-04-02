"use client";

import type React from "react";

import { Briefcase, Award, Brain, Heart } from "lucide-react";
import CareerTools from "../careerStagetools";
import { COMMUNITY_URL } from "@/consts";

const AdvancedCareerToolsData = [
  {
    icon: <Briefcase className="h-6 w-6" />,
    title: "Executive Leadership Navigator",
    description:
      "A career strategy tool designed for senior professionals and executives to navigate leadership transitions and boardroom opportunities.",
    link: "https://gps.careerlink.ai/careergps/executive-leadership-navigator-6d727c198e",
    color: "bg-pink-600",
  },
  {
    icon: <Award className="h-6 w-6" />,
    title: "C-Suite & Boardroom Readiness",
    description:
      "Comprehensive training for executives aiming for C-suite roles, corporate governance, and board leadership.",
    link: "https://gps.careerlink.ai/careergps/c-suite-boardroom-readiness-658089e2fe",
    color: "bg-emerald-600",
  },
  {
    icon: <Brain className="h-6 w-6" />,
    title: "AI & Business Transformation",
    description:
      "Advanced AI and automation strategies for executives to drive business innovation and digital transformation.",
    link: "https://gps.careerlink.ai/careergps/ai-business-transformation-d09ea5df76",
    color: "bg-amber-600",
  },
  {
    icon: <Heart className="h-6 w-6" />,
    title: "Mentorship & Social Impact",
    description:
      "Opportunities to give back by mentoring future leaders, investing in social causes, and driving community impact.",
    link: "https://gps.careerlink.ai/careergps/mentorship-social-impact-bee33b1af1",
    color: "bg-indigo-600",
  },
];

export default function AdvancedCareerTools() {
  return (
    <CareerTools
      tools={AdvancedCareerToolsData}
      explore_tool_link={COMMUNITY_URL + "/careergps?career_stage=4"}
      career_stage="Advanced Career"
      description="Tools tailored for senior professionals and executives to refine leadership, drive AI innovation, and leave a lasting impact through mentorship and social initiatives."
    />
  );
}
