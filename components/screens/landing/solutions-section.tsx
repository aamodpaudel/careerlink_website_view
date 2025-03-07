"use client";

import { motion } from "framer-motion";
import { Compass, Briefcase, Users2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";

const solutions = [
  {
    id: "careergps",
    title: "CareerGPS",
    subtitle: "Your Personal Digital Coach",
    description:
      "Your all-in-one tool to explore interest, map career journey, and provide recommendations to achieve your goals.",
    icon: Compass,
    stats: "Over 45,000 careerGPS consultations completed!",
    features: [
      "Personalized career guidance and planning",
      "Skill gap analysis and development paths",
      "Industry-specific insights and trends",
      "Choice between digital agents or human professionals",
      "AI-driven career recommendations",
    ],
    videoDescription:
      "Watch how CareerGPS provides personalized guidance for your career journey",
    ctaText: "Try CareerGPS",
    href: "/careergps",
  },
  {
    id: "businessgps",
    title: "BusinessGPS",
    subtitle: "Your Business Growth Strategy Coach",
    description: "Create AI investment strategy for your business growth.",
    icon: Briefcase,
    stats: "Over 10 businessGPS consultations completed!",
    features: [
      "AI Talent Management Strategy",
      "Technology Investment Planning",
      "Reduce hiring costs by 50%",
      "Upskill teams 5x faster",
      "Industry-specific AI implementation",
    ],
    videoDescription: "Discover how BusinessGPS transforms business operations",
    ctaText: "Try BusinessGPS",
    href: "/businessgps",
  },
  {
    id: "careercircles",
    title: "Career Circles",
    subtitle: "Learn and Grow Together",
    description:
      "Join tight-knit learning communities with shared objectives and complimentary skills.",
    icon: Users2,
    stats: "Over 25 Career Circles Completed!",
    features: [
      "Connect with like-minded professionals",
      "Access to digital agents and career coaches",
      "Collaborative learning environment",
      "Industry-specific circles",
      "Regular knowledge sharing sessions",
    ],
    videoDescription:
      "See how Career Circles foster professional growth through community",
    ctaText: "Join a Circle",
    href: "/career-circle",
  },
];

export function SolutionsSection() {
  return (
    <motion.section
      className="py-12 md:py-16 dark:bg-gray-900 rounded-2xl"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.4 }}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="md:text-center mb-16">
          <h2 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none mb-4">
            One Platform.{" "}
            <span className="text-pink-600 dark:text-pink-400 inline-block relative">
              Many Solutions.
            </span>
          </h2>
          <p className="text-muted-foreground md:text-xl max-w-3xl mx-auto">
            Comprehensive tools and services designed to empower your career
            journey and business growth through AI-driven insights and community
            support.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {solutions.map((solution, index) => (
            <motion.div
              key={solution.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="overflow-hidden border-0 shadow-lg dark:bg-gray-800/80 backdrop-blur-sm h-full flex flex-col">
                <CardContent className="p-0 flex flex-col h-full bg-white">
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="rounded-full bg-amber-600/10 p-3 shadow-inner">
                        <solution.icon className="h-5 w-5 text-amber-600 dark:text-amber-400" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-xl text-gray-900 dark:text-white">
                          {solution.title}
                        </h3>
                        <p className="text-muted-foreground text-sm">
                          {solution.subtitle}
                        </p>
                      </div>
                    </div>

                    <p className="text-md mb-4 text-gray-700 dark:text-gray-300">
                      {solution.description}
                    </p>

                    <ul className="space-y-2 mb-6 flex-grow">
                      {solution.features.map((feature, index) => (
                        <li
                          key={index}
                          className="flex items-start text-sm text-gray-600 dark:text-gray-400"
                        >
                          <div className="mr-2 mt-1 h-1.5 w-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400 flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto">
                      <p className="font-medium text-emerald-600 dark:text-emerald-400 mb-4 inline-block px-3 py-1 bg-emerald-50 dark:bg-emerald-900/30 rounded-full text-sm">
                        {solution.stats}
                      </p>

                      <Link href={solution.href}>
                        <Button
                          size="lg"
                          className="h-12 text-md bg-emerald-600 hover:bg-emerald-700 text-white w-full shadow-md hover:shadow-lg hover:cursor-pointer"
                        >
                          {solution.ctaText}{" "}
                          <ArrowRight className="h-3.5 w-3.5 ml-1.5" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
