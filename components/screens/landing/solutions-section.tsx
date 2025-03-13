"use client";

import { motion } from "framer-motion";
import { Compass, Briefcase, Users2, Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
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
    href: "/careergps/individual",
    popular: true,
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
    popular: false,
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
    popular: false,
  },
];

export function SolutionsSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="container max-w-7xl mx-auto px-4 md:px-6">
        <motion.div
          className=" mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-left md:text-center text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none mb-4">
            One Platform{" "}
            <span className="text-pink-600 dark:text-pink-400">
              Many Solutions.
            </span>
          </h2>
          <p className=" max-w-3xl text-left md:text-center text-muted-foreground md:text-xl mb-16  mx-auto">
            Comprehensive tools and services designed to empower your career
            journey and business growth through AI-driven insights and community
            support.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {solutions.map((solution, index) => (
            <motion.div
              key={solution.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden"
            >
              <div className="p-6 flex flex-col h-full">
                <div className="flex justify-between items-start mb-4">
                  <div className="h-10 w-10 rounded-lg bg-pink-50 flex items-center justify-center">
                    <solution.icon className="h-5 w-5 text-pink-500" />
                  </div>
                  {solution.popular && (
                    <span className="inline-block px-2.5 py-1 rounded-full text-xs font-medium bg-pink-50 text-pink-600">
                      Popular
                    </span>
                  )}
                </div>

                <div className="mb-4">
                  <h3 className="text-xl font-semibold text-slate-900 mb-1">
                    {solution.title}
                  </h3>
                  <p className="text-pink-600 text-sm font-medium mb-2">
                    {solution.subtitle}
                  </p>
                  <p className="text-slate-600 text-sm">
                    {solution.description}
                  </p>
                </div>

                <div className="mb-6">
                  <h4 className="font-medium text-slate-900 mb-3">
                    What You&apos;ll Get
                  </h4>
                  <ul className="space-y-2">
                    {solution.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <Check className="h-4 w-4 text-pink-500 mt-1 mr-2 flex-shrink-0" />
                        <span className="text-sm text-slate-600">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-6 mt-auto">
                  <span className="inline-block px-3 py-1 bg--50 text-pink-600 bg-pink-50 rounded-full text-xs font-medium">
                    {solution.stats}
                  </span>
                </div>

                <Link href={solution.href} className="block">
                  <Button
                    size="lg"
                    className="w-full bg-pink-600 hover:bg-pink-700 text-white hover:cursor-pointer"
                  >
                    {solution.ctaText}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
