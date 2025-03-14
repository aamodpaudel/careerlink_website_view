"use client";

import type React from "react";

import { useEffect, useState } from "react";
import {
  Loader2,
  BrainCircuit,
  BriefcaseBusiness,
  BarChartIcon,
  User,
  Award,
  Settings,
} from "lucide-react";
import { getFeaturedGroups } from "@/services/api/getService";
import CircleCard from "./circle-card";
import TopicCard from "./topic-card";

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
type CircleLeader = {
  name: string;
  title: string;
  avatar: string;
};
export type CircleCardProps = {
  circle: {
    id: string | number;
    name: string;
    description: string;
    badge?: string;
    title?: string;
    leader?: CircleLeader;
    href?: string;
    cover_image?: string | null;
    start_date?: string;
    end_date?: string;
    countries?: string[];
    maximum_size?: number;
    total_members?: string | number;
    name_slug?: string;
    is_featured?: boolean;
    skills_detailed?: Array<{ id: number; name: string }>;
    topics_detailed?: Array<{ id: number; name: string }>;
  };
};

export default function FeaturedCircles() {
  const [featuredCircles, setFeaturedCircles] = useState<
    CircleCardProps["circle"][]
  >([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    getFeaturedGroups({ group_type: "circle" })
      .then((response) => {
        if (response.data && Array.isArray(response.data.results)) {
          setFeaturedCircles(response.data.results);
        } else if (response.data && response.data.results) {
          setFeaturedCircles([response.data.results]);
        } else {
          console.error("Unexpected response format:", response.data);
          setFeaturedCircles([]);
        }
      })
      .catch((error) => {
        console.error("Error fetching featured circles:", error);
        setFeaturedCircles([]);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-4xl font-bold tracking-tight text-gray-900 md:text-5xl">
              Featured <span className="text-pink-600">Circles</span>
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-gray-600">
              Join our curated selection of circles led by industry experts and
              connect with like-minded professionals
            </p>
          </div>

          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-12">
              <Loader2 className="h-12 w-12 text-pink-600 animate-spin" />
              <p className="mt-4 text-gray-600">Loading featured circles...</p>
            </div>
          ) : (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
              {featuredCircles.length > 0 ? (
                featuredCircles.map((circle) => (
                  <CircleCard key={circle.id} circle={circle} />
                ))
              ) : (
                <div className="col-span-3 py-12 text-center text-gray-500">
                  No featured circles available at the moment.
                </div>
              )}
            </div>
          )}
        </div>
      </section>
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
    </div>
  );
}
