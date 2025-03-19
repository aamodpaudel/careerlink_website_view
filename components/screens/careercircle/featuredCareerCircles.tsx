"use client";

import type React from "react";

import {
  BrainCircuit,
  BriefcaseBusiness,
  BarChartIcon,
  User,
  Award,
  Settings,
} from "lucide-react";
import TopicCard from "./topic-card";
import FeaturedCircles from "../featuredCircles";

const topics = [
  {
    id: "topic-1",
    title: "Artificial Intelligence",
    icon: <BrainCircuit className="h-6 w-6" />,
  },
  {
    id: "topic-2",
    title: "Business Strategy",
    icon: <BriefcaseBusiness className="h-6 w-6" />,
  },
  {
    id: "topic-3",
    title: "Data Science",
    icon: <BarChartIcon className="h-6 w-6" />,
  },
  { id: "topic-4", title: "Leadership", icon: <User className="h-6 w-6" /> },
  { id: "topic-5", title: "Design", icon: <Award className="h-6 w-6" /> },
  {
    id: "topic-6",
    title: "Engineering",
    icon: <Settings className="h-6 w-6" />,
  },
];

export default function FeaturedCareerCircles() {
  return (
    <>
      <FeaturedCircles />
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-4xl font-bold tracking-tight text-gray-900 md:text-5xl">
              Browse by <span className="text-pink-600">Topic</span>
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-gray-600">
              Explore circles organized by area of interest and find your
              perfect community
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
            {topics.map((topic) => (
              <TopicCard key={topic.id} topic={topic} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
