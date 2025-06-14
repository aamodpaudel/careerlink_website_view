"use client";

import React, { useEffect, useState } from "react";
import { Calendar, Users, Award, DollarSign, Clock } from "lucide-react";
import GenericHeroSection from "@/components/herosection-generic";

const SUMMER_CAMP_CIRCLE_URL =
  "https://gps.careerlink.ai/circle/learn-essential-ai-skills-summer-course-targeted-to-high-school-students-833933b32c";
const heroconfig = {
  title: {
    sections: [
      { text: "Pioneers Academy for " },
      { text: "High School", highlight: true },
      { text: "" },
    ],
  },
  description:
    "Hands-on AI Summer Bootcamp for Students in High School. Today's AI enthusiasts in school are tomorrow's AI developers, leaders & entrepreneurs in industry. Build meaningful AI applications, master deep-learning fundamentals, and become an AI innovator in just 4 weeks.",
  avatars: [
    "/images/hero-avatar-2.png",
    "/images/hero-avatar-1.png",
    "/images/hero-avatar-3.png",
    "/images/hero-avatar-4.png",
  ],
  statsText: "Limited Spots Available - Only 10 Students",
  statsHighlight: "",
  ctaText: "Apply Now - Early Registration $800",
  ctaUrl: SUMMER_CAMP_CIRCLE_URL,
  ctaIcon: true,
  imageSrc: "/images/hero-highschool.png",
  imageAlt: "Summer Camp Hero Image",
};

const Features = [
  {
    icon: <Calendar className="w-8 h-8 text-pink-600 mx-auto mb-3" />,
    title: "Duration",
    description: "July 31 - Aug 30, 2025",
  },
  {
    icon: <Users className="w-8 h-8 text-pink-600 mx-auto mb-3" />,
    title: "Class Size",
    description: "Limited to 10 Students",
  },
  {
    icon: <Award className="w-8 h-8 text-pink-600 mx-auto mb-3" />,
    title: "Certificate",
    description: "Included",
  },
  {
    icon: <DollarSign className="w-8 h-8 text-pink-600 mx-auto mb-3" />,
    title: "Investment",
    description: "$800 Cost-friendly",
  },
];
const HeroSection = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    const targetDate = new Date("2025-07-31T00:00:00");

    const updateCountdown = () => {
      const now = new Date().getTime();
      const distance = targetDate.getTime() - now;

      if (distance > 0) {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor(
            (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
          ),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        });
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <GenericHeroSection {...heroconfig} />
      <div
        className={`transition-all duration-1000 transform max-w-5xl mx-auto ${
          isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
        }`}
        style={{ transitionDelay: "200ms" }}
      >
        <div className="bg-pink-100 rounded-2xl p-6 mb-8 border border-pink-200 ">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Clock className="w-5 h-5 text-pink-600" />
            <span className="text-pink-700 font-semibold">
              Upcoming Course Starts Within:
            </span>
          </div>
          <div className="grid grid-cols-4 gap-4 max-w-md mx-auto">
            {[
              { label: "Days", value: timeLeft.days },
              { label: "Hours", value: timeLeft.hours },
              { label: "Minutes", value: timeLeft.minutes },
              { label: "Seconds", value: timeLeft.seconds },
            ].map((item) => (
              <div key={item.label} className="text-center">
                <div className="bg-white rounded-lg p-3 shadow-md border">
                  <div className="text-2xl font-bold text-pink-600">
                    {item.value}
                  </div>
                  <div className="text-xs text-gray-600 uppercase tracking-wide">
                    {item.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12 text-center">
          {Features.map((feature, index) => (
            <div
              key={index}
              className="bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-lg border border-pink-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              {feature.icon}
              <h3 className="font-semibold text-pink-700 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};
export default HeroSection;
