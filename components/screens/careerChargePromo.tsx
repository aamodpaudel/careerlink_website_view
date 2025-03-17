"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  ArrowRight,
  Mail,
  CheckCircle,
  Rocket,
  Target,
  Award,
  Briefcase,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { CAREER_GPS_URL } from "@/consts";
import NewsletterSection from "./newsletter";

const FEATURES = [
  {
    icon: <Rocket className="h-4 w-4" />,
    text: "Personalized career roadmaps",
  },
  {
    icon: <Target className="h-4 w-4" />,
    text: "Access to industry experts",
  },
  {
    icon: <Briefcase className="h-4 w-4" />,
    text: "Exclusive job opportunities",
  },
  {
    icon: <Award className="h-4 w-4" />,
    text: "Skills assessment & development",
  },
];

// Text Section Component
const TextSection = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="lg:w-1/2 text-center lg:text-left"
    >
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-4xl sm:text-5xl font-bold tracking-tight mb-6 text-gray-900"
      >
        Take charge of your career
        <span className="block mt-1 text-pink-600">in minutes</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="text-xl leading-8 text-gray-700 mb-8 max-w-xl mx-auto lg:mx-0"
      >
        Navigate your professional journey with personalized guidance, expert
        resources, and a supportive community.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="space-y-8"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8 max-w-xl mx-auto lg:mx-0">
          {FEATURES.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ x: -5, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4 + index * 0.1, duration: 0.3 }}
              className="flex items-center space-x-2"
            >
              <div className="flex-shrink-0 h-6 w-6 rounded-full bg-white flex items-center justify-center text-pink-600">
                {feature.icon}
              </div>
              <span className="text-gray-700">{feature.text}</span>
            </motion.div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 justify-center lg:justify-start">
          <Link href={CAREER_GPS_URL} className="w-full sm:w-auto">
            <Button
              size="lg"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="w-full sm:w-auto relative bg-pink-600 hover:bg-pink-700 text-white h-12 px-6 rounded-lg transition-all duration-200 shadow-md shadow-pink-500/10 hover:shadow-pink-500/20"
            >
              <span className="relative z-10 flex items-center">
                Try CareerGPS Free
                <motion.div
                  animate={{ x: isHovered ? 3 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ArrowRight className="ml-2 h-4 w-4" />
                </motion.div>
              </span>
            </Button>
          </Link>

          <p className="text-sm text-gray-600">
            No credit card • Cancel anytime
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default function CareerChargePromo() {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-pink-50 via-pink-100 to-whites mt-8">
      <div className="relative min-h-[65vh] flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            <TextSection />
            <NewsletterSection />
          </div>
        </div>
      </div>
    </div>
  );
}
