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
    title: "Interest Explorer",
    description:
      "Identifies career paths that align with professionals' interests and values.",
    link: "https://gps.careerlink.ai/careergps/interest-explorer-3139cddc3a",
    color: "bg-emerald-600",
  },
  {
    icon: <Lightbulb className="h-6 w-6" />,
    title: "AI Tutor",
    description:
      "Provides personalized learning experiences to help professionals develop AI skills.",
    link: "https://gps.careerlink.ai/careergps/ai-tutor-4186652489",
    color: "bg-amber-600",
  },
  {
    icon: <Rocket className="h-6 w-6" />,
    title: "Above and Beyond Career",
    description:
      "A strategic career planning tool designed for early career professionals seeking leadership roles and career transitions.",
    link: "https://gps.careerlink.ai/careergps/above-and-beyond-career-262452e3a8",
    color: "bg-indigo-600",
  },
];

export default function EarlyCareerTools() {
  return (
    <CareerTools
      tools={EarlyCareerToolsData}
      explore_tool_link={COMMUNITY_URL + "/careergps?career_stage=3"}
      career_stage="Early Career"
      description="Tools designed specifically to help early career professionals navigate job searches, skill development, and entrepreneurship."
    />
  );
}
