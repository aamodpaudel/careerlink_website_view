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
  description: (
    <div className="text-justify">
      <p className="mb-2">
        Hands-on AI Summer Bootcamp for Students in High School. Today&apos;s AI
        enthusiasts in school are tomorrow&apos;s AI developers, leaders &
        entrepreneurs in industry. Build meaningful AI applications, master
        deep-learning fundamentals, and become an AI innovator in just 4 weeks.
        Gain mentorship from AI researchers at{" "}
        <span className="font-semibold text-pink-600">
          top US universities & Fortune 500 companies
        </span>
        .
      </p>
    </div>
  ),
  avatars: [
    "/images/hero-avatar-2.png",
    "/images/hero-avatar-1.png",
    "/images/hero-avatar-3.png",
    "/images/hero-avatar-4.png",
  ],
  statsText: "Limited Spots Available - Only 10 Students",
  statsHighlight: "",
  ctaText: (
    <>
      Apply Now - <s>$800</s> $600{" "}
      <span className="text-sm">- 25% off Early Registration</span>
    </>
  ),
  ctaUrl: SUMMER_CAMP_CIRCLE_URL,
  ctaIcon: true,
  imageSrc: "/images/hero-highschool.png",
  imageAlt: "Summer Camp Hero Image",
};

const Features = [
  {
    icon: <Calendar className="w-8 h-8 text-pink-600 mx-auto mb-3" />,
    title: "Duration",
    description: "4 weeks - 8 sessions",
  },
  {
    icon: <Users className="w-8 h-8 text-pink-600 mx-auto mb-3" />,
    title: "Class Size",
    description: "Limited to 10 Students",
  },
  {
    icon: <Award className="w-8 h-8 text-pink-600 mx-auto mb-3" />,
    title: "Certificate",
    description: "Included with Course",
  },
  {
    icon: <DollarSign className="w-8 h-8 text-pink-600 mx-auto mb-3" />,
    title: "Cost",
    description: "$600 after 25% off",
  },
];
const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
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
          <div className="flex items-center justify-center gap-2 mb-4 text-center">
            <Clock className="w-5 h-5 text-pink-600 flex-shrink-0" />
            <span className="text-pink-700 font-semibold text-lg">
              Courses are already running for June. Upcoming Courses will start for:
            </span>
          </div>
          <div className="grid grid-cols-3 gap-4 max-w-md mx-auto mb-4">
            {["July", "August", "September"].map((month) => (
              <div key={month} className="text-center">
                <div className="bg-white rounded-lg p-3 shadow-md border">
                  <div className="text-xl font-bold text-pink-600 break-words">
                    {month}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-lg text-gray-700">
            Taught by world class mentors from universities like{" "}
            <span className="font-semibold text-[#DB2777] text-xl">NYU</span> & industries like{" "}
            <span className="font-semibold text-[#DB2777] text-xl">Microsoft</span>
          </p>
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
