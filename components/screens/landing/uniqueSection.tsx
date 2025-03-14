"use client";

import {
  Check,
  Users,
  Sparkles,
  GraduationCap,
  Heart,
  ArrowRight,
} from "lucide-react";
import { useState, useRef } from "react";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { motion, useInView } from "framer-motion";

export default function UniqueValues() {
  const [activeValue, setActiveValue] = useState(0);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  const values = [
    {
      icon: <Users className="h-10 w-10" />,
      title: "Your Career is Our Focus",
      description:
        "Our platform is built around you as a person because we know that your success drives organizations' success.",
      color: "bg-gradient-to-br from-blue-500 to-purple-500",
      visual: {
        image: "/images/hero-avatar-1.png",
        quote: "The platform that truly understands my career goals.",
        quote_by: "Ritesh",
        stats: [
          "94% user satisfaction",
          "2x career growth rate",
          "Personalized guidance",
        ],
      },
    },
    {
      icon: <GraduationCap className="h-10 w-10" />,
      title: "Career Building Never Stops",
      description:
        "We understand that careers are a lifelong journey, starting early and evolving constantly.",
      color: "bg-gradient-to-br from-green-500 to-teal-500",
      visual: {
        image: "/images/hero-avatar-2.png",
        quote: "I've found opportunities I never knew existed.",
        quote_by: "James",
        stats: [
          "Continuous learning paths",
          "Skill gap analysis",
          "Future-proof career planning",
        ],
      },
    },
    {
      icon: <Sparkles className="h-10 w-10" />,
      title: "Focus on Experience",
      description:
        "We believe in personalized experience where people learn from respected professionals in small, close-knit groups called Circles.",
      color: "bg-gradient-to-br from-amber-500 to-orange-500",
      visual: {
        image: "/images/hero-avatar-3.png",
        quote: "My Circle has become my professional family.",
        quote_by: "Sarah",
        stats: [
          "Circles of 5-8 people",
          "Expert-led discussions",
          "Real-world applications",
        ],
      },
    },
    {
      icon: <Heart className="h-10 w-10" />,
      title: "Empowering Hidden Talents",
      description:
        "We empower underserved communities by providing hope, opportunities, and support to unlock their potential.",
      color: "bg-gradient-to-br from-pink-500 to-rose-500",
      visual: {
        image: "/images/hero-avatar-4.png",
        quote: "This platform gave me a voice I never had before.",
        quote_by: "Dinesh",
        stats: [
          "Scholarship programs",
          "Mentorship matching",
          "Community support networks",
        ],
      },
    },
  ];

  return (
    <section className="md:py-20 px-4 md:px-6" ref={sectionRef}>
      <div className="container mx-auto max-w-6xl">
        <motion.div
          className="md:text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none md:p-2">
            We are <span className="text-pink-600">Unique!</span>
          </h2>
          <p className="text-muted-foreground md:text-xl py-2 md:mb-16 max-w-2xl mx-auto text-lg">
            Unlike other social networking tools, our platform is guided from
            core values
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {values.map((value, index) => (
              <div
                key={index}
                className={cn(
                  "p-6 rounded-xl cursor-pointer transition-all duration-300 border",
                  activeValue === index
                    ? "shadow-lg border-primary/50 bg-white dark:bg-gray-800"
                    : "hover:shadow-md border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/50"
                )}
                onClick={() => setActiveValue(index)}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={cn(
                      "rounded-full p-3 text-white flex-shrink-0",
                      value.color
                    )}
                  >
                    {value.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
                      {value.title}
                      {activeValue === index && (
                        <Check className="h-5 w-5 text-primary" />
                      )}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      {value.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
          <motion.div
            className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl  lg:block"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div
              className={cn(
                "absolute inset-0 transition-all duration-500 opacity-80",
                values[activeValue].color
              )}
            />
            <div className="absolute inset-0 flex flex-col items-center justify-between p-10 text-white">
              <div className="bg-black/30 backdrop-blur-sm p-6 rounded-xl w-full max-w-md">
                <blockquote className="text-xl italic font-light">
                  &quot;{values[activeValue].visual.quote}&quot; ─{" "}
                  {values[activeValue].visual.quote_by}
                </blockquote>
              </div>

              <div className="relative">
                <div className="absolute -inset-4 rounded-full bg-white/10 "></div>
                <Image
                  src={values[activeValue].visual.image}
                  alt={values[activeValue].title}
                  className="w-40 h-40 object-cover rounded-full border-4 border-white"
                  width={300}
                  height={300}
                />
              </div>
              <div className="bg-black/30 backdrop-blur-sm p-6 rounded-xl w-full max-w-md">
                <h4 className="font-bold text-lg mb-3 flex items-center">
                  Why This Matters <ArrowRight className="ml-2 h-4 w-4" />
                </h4>
                <ul className="space-y-2">
                  {values[activeValue].visual.stats.map((stat, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-white"></div>
                      {stat}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
