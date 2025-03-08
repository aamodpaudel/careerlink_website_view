"use client";

import { motion } from "framer-motion";
import {
  Compass,
  Briefcase,
  Users2,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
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
    href: "/careergps",
    color: "from-pink-400 to-pink-600",
    lightColor: "bg-pink-50",
    textColor: "text-pink-600",
    iconColor: "text-pink-500",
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
    color: "from-rose-400 to-pink-500",
    lightColor: "bg-rose-50",
    textColor: "text-rose-600",
    iconColor: "text-rose-500",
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
    color: "from-fuchsia-400 to-pink-500",
    lightColor: "bg-fuchsia-50",
    textColor: "text-fuchsia-600",
    iconColor: "text-fuchsia-500",
  },
];

export function SolutionsSection() {
  return (
    <section className="py-24 md:py-32 relative overflow-hidden bg-gradient-to-b from-pink-50 to-white">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <h2 className="md:text-center text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none mb-4">
            One Platform{" "}
            <span className="text-pink-600 dark:text-pink-400">
              Many Solutions.
            </span>
          </h2>
          <p className=" max-w-3xl md:text-center text-muted-foreground md:text-xl mb-16  mx-auto">
            Comprehensive tools and services designed to empower your career
            journey and business growth through AI-driven insights and community
            support.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {solutions.map((solution, index) => (
            <motion.div
              key={solution.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              viewport={{ once: true }}
              className="h-full"
            >
              <div className="relative h-full group bg-white">
                <div
                  className="absolute inset-0 rounded-3xl transition-all duration-300 
                  group-hover:shadow-[0_8px_30px_rgba(249,168,212,0.15)] 
                  border border-pink-100 group-hover:border-pink-200 overflow-hidden"
                >
                  <div
                    className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${solution.color}`}
                  ></div>
                </div>

                <div className="relative p-8 flex flex-col h-full">
                  <div className="mb-6">
                    <div
                      className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl ${solution.lightColor} mb-5 transition-transform duration-300 group-hover:scale-110`}
                    >
                      <solution.icon
                        className={`h-7 w-7 ${solution.iconColor}`}
                      />
                    </div>
                    <h3 className="font-bold text-2xl text-slate-800 mb-2 group-hover:text-slate-900 transition-colors duration-300">
                      {solution.title}
                    </h3>
                    <p className={`${solution.textColor} font-medium`}>
                      {solution.subtitle}
                    </p>
                  </div>

                  <p className="text-slate-600 mb-7 group-hover:text-slate-700 transition-colors duration-300">
                    {solution.description}
                  </p>

                  <ul className="space-y-3 mb-8 flex-grow">
                    {solution.features.map((feature, idx) => (
                      <motion.li
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: idx * 0.05 }}
                        viewport={{ once: true }}
                        className="flex items-start text-slate-700"
                      >
                        <CheckCircle2
                          className={`mr-3 h-5 w-5 flex-shrink-0 ${solution.iconColor}`}
                        />
                        <span>{feature}</span>
                      </motion.li>
                    ))}
                  </ul>

                  <div className="mt-auto">
                    <div className="mb-6">
                      <span
                        className={`inline-block px-4 py-1.5 ${solution.lightColor} ${solution.textColor} rounded-full text-sm font-medium`}
                      >
                        {solution.stats}
                      </span>
                    </div>

                    <Link href={solution.href} className="block">
                      <Button
                        className={`w-full h-14 bg-gradient-to-r ${solution.color} hover:brightness-105 text-white rounded-xl font-medium text-base transition-all duration-300 shadow-sm hover:shadow-md overflow-hidden`}
                      >
                        <span className="inline-flex items-center justify-center">
                          <span>{solution.ctaText}</span>
                          <span className="relative ml-2 inline-flex items-center justify-center w-5 h-5 overflow-hidden">
                            <span className="inline-flex items-center justify-center absolute transition-all duration-300 transform group-hover:translate-x-8">
                              <ArrowRight className="h-5 w-5" />
                            </span>
                            <span className="inline-flex items-center justify-center absolute transition-all duration-300 transform -translate-x-8 group-hover:translate-x-0">
                              <ArrowRight className="h-5 w-5" />
                            </span>
                          </span>
                        </span>
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
