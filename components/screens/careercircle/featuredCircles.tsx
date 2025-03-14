"use client";

import type React from "react";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  MapPin,
  Users,
  Award,
  Clock,
  Loader2,
  BrainCircuit,
  BriefcaseBusiness,
  ChartBar,
  User,
  Settings,
} from "lucide-react";
import { getFeaturedGroups } from "@/services/api/getService";
import { COMMUNITY_URL } from "@/consts";

type CircleLeader = {
  name: string;
  title: string;
  avatar: string;
};

type FeaturedCircle = {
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
  name_slug?: string;
  group_duration?: string;
  is_featured?: boolean;
};

type Topic = {
  id: string;
  title: string;
  icon?: React.ReactNode;
};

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
  { id: "topic-3", title: "Data Science", icon:<ChartBar className="h-6 w-6" /> },
  { id: "topic-4", title: "Leadership", icon: <User className="h-6 w-6" /> },
  { id: "topic-5", title: "Design", icon: <Award className="h-6 w-6" /> },
  { id: "topic-6", title: "Engineering", icon: <Settings className="h-6 w-6" /> },
];

function CircleCard({ circle }: { circle: FeaturedCircle }) {
  const formatDate = (dateString?: string) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const getCountryNames = (countryCodes?: string[]) => {
    if (!countryCodes || countryCodes.length === 0) return "Global";
    if (countryCodes.length > 3) return "Multiple Countries";

    const countryMap: Record<string, string> = {
      US: "United States",
      CA: "Canada",
      AU: "Australia",
      MX: "Mexico",
      GB: "United Kingdom",
      DE: "Germany",
      FR: "France",
      ES: "Spain",
      IT: "Italy",
      BR: "Brazil",
      IN: "India",
      CN: "China",
      JP: "Japan",
      KR: "South Korea",
      RU: "Russia",
      ZA: "South Africa",
      NG: "Nigeria",
      KE: "Kenya",
      EG: "Egypt",
      SA: "Saudi Arabia",
      AE: "United Arab Emirates",
      QA: "Qatar",
      KW: "Kuwait",
      OM: "Oman",
      BH: "Bahrain",
      PH: "Philippines",
      SG: "Singapore",
      MY: "Malaysia",
      ID: "Indonesia",
      TH: "Thailand",
      VN: "Vietnam",
      NZ: "New Zealand",
      AR: "Argentina",
      CL: "Chile",
      CO: "Colombia",
      PE: "Peru",
      VE: "Venezuela",
      EC: "Ecuador",
      BO: "Bolivia",
      PY: "Paraguay",
      UY: "Uruguay",
      CR: "Costa Rica",
      PA: "Panama",
      CU: "Cuba",
      JM: "Jamaica",
      HT: "Haiti",
      DO: "Dominican Republic",
      PR: "Puerto Rico",
      NP: "Nepal",
    };

    return countryCodes.map((code) => countryMap[code] || code).join(", ");
  };

  return (
    <div className="group relative overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:shadow-md">
      <div className="relative h-48 w-full overflow-hidden bg-gradient-to-r from-pink-500/20 to-purple-500/20">
        {circle.cover_image && (
          <Image
            src={circle.cover_image}
            alt={circle.name || circle.title || ""}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
        {(circle.badge || circle.is_featured) && (
          <span className="absolute left-4 top-4 rounded-full bg-pink-600 px-3 py-1 text-xs font-medium text-white shadow-md">
            {circle.badge || "Featured"}
          </span>
        )}
      </div>

      <div className="p-6">
        <h3 className="mb-3 text-xl font-bold text-gray-800 line-clamp-2">
          {circle.name || circle.title}
        </h3>

        <p className="mb-4 text-gray-600 line-clamp-3">{circle.description}</p>

        <div className="mb-6 space-y-2 text-sm">
          {circle.start_date && (
            <div className="flex items-center text-gray-600">
              <Calendar className="mr-2 h-4 w-4" />
              <span>
                {formatDate(circle.start_date)}{" "}
                {circle.end_date ? `- ${formatDate(circle.end_date)}` : ""}
              </span>
            </div>
          )}

          {circle.countries && circle.countries.length > 0 && (
            <div className="flex items-center text-gray-600">
              <MapPin className="mr-2 h-4 w-4" />
              <span>{getCountryNames(circle.countries)}</span>
            </div>
          )}

          {circle.maximum_size && (
            <div className="flex items-center text-gray-600">
              <Users className="mr-2 h-4 w-4" />
              <span>Up to {circle.maximum_size} participants</span>
            </div>
          )}

          {circle.group_duration && (
            <div className="flex items-center text-gray-600">
              <Clock className="mr-2 h-4 w-4" />
              <span className="capitalize">
                {circle.group_duration} duration
              </span>
            </div>
          )}
        </div>

        {circle.leader && (
          <div className="mb-6 flex items-center">
            <Image
              src={
                circle.leader.avatar || "/placeholder.svg?height=48&width=48"
              }
              alt={circle.leader.name}
              width={48}
              height={48}
              className="mr-3 rounded-full border border-gray-200"
            />
            <div>
              <p className="font-medium text-gray-800">{circle.leader.name}</p>
              <p className="text-sm text-gray-500 line-clamp-1">
                {circle.leader.title}
              </p>
            </div>
          </div>
        )}

        <Link
          href={COMMUNITY_URL + `/org/${circle.name_slug}`}
          className="flex w-full items-center justify-center rounded-md bg-emerald-600 px-4 py-3 font-medium text-white transition-colors hover:bg-emerald-700"
        >
          <span>Join Circle</span>
          <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}

export function TopicCard({ topic }: { topic: Topic }) {
  return (
    <Link href="/portal" className="block h-full">
      <div className="group relative h-full overflow-hidden rounded-xl border border-amber-500/20 bg-amber-600/15 p-6 shadow-sm transition-all duration-300 hover:shadow-md hover:shadow-amber-500/30 hover:-translate-y-1">
        <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-amber-500/10 transition-transform duration-500 group-hover:scale-150"></div>

        <div className="flex items-center">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-500/20 text-amber-600 transition-colors duration-300 group-hover:bg-amber-500/30">
            {topic.icon}
          </div>
          <h3 className="ml-3 text-xl font-medium text-gray-800 transition-colors duration-300 group-hover:text-amber-800">
            {topic.title}
          </h3>
        </div>

        <div className="mt-4 flex items-center text-sm font-medium text-amber-700 transition-colors duration-300 group-hover:text-amber-800">
          <span>Explore Circles</span>
          <ArrowRight className="ml-2 h-4 w-4 transition-all duration-300 group-hover:translate-x-2 group-hover:opacity-100 opacity-70" />
        </div>
      </div>
    </Link>
  );
}
export default function FeaturedCircles() {
  const [featuredCircles, setFeaturedCircles] = useState<FeaturedCircle[]>([]);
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

  useEffect(() => {
    console.log("Featured Circles:", featuredCircles);
  }, [featuredCircles]);

  return (
    <div className="">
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
            <Loader2 className="mx-auto h-12 w-12 text-pink-600 animate-spin" />
          ) : (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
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
