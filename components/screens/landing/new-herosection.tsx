"use client";

import {
  CAREERLINK_VIDEO_URL,
  EXPLAINER_VIDEO_URL,
} from "@/consts";

import { motion } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";
import GetStarted from "./getstarted";
import { BookOpen, Users, Briefcase } from "lucide-react";
import Banner from "@/components/banner";
// Removed icon imports for Learn.Apply.Grow stats; using numeric text instead

export default function HeroSectionBanner() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [showBanner, setShowBanner] = useState(true);
  const handleBannerClick = () => {
    window.open("https://careerlink.ai/aisummercamp", "_blank");
  };
  const videoVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        type: "spring",
        stiffness: 70,
      },
    },
  };
  const statsData = [
    {
      value: "1500+",
      label: "Users already assessed their AI proficiency",
      color: "bg-pink-600 text-white",
    },
    {
      value: "30+",
      label: "Real-world AI use cases across career stages",
      color: "bg-pink-600 text-white",
    },
    {
      value: "100+",
      label: "Different AI-driven career circles completed",
      color: "bg-pink-600 text-white",
    },
  ];

  const quickActionsData = [
    {
      icon: BookOpen,
      title: "AI Skills Training",
      description: "For individuals who want to learn essential AI skills",
      href: "/aitraining",
    },
    {
      icon: Users,
      title: "Need Talent for AI Project",
      description: "For entrepreneurs & organizations needing AI R&D help",
      href: "/submit-rd-project",
    },
    {
      icon: Briefcase,
      title: "AI Internships & Jobs",
      description: "For students & early-stage job seekers",
      href: "/careers",
    },
  ];

  const backedByData = [
    {
      src: "/images/nvidia-inception.png",
      alt: "NVIDIA Inception",
      width: 180,
      height: 45,
    },
    {
      src: "/images/aws-startups.png",
      alt: "AWS Startups",
      width: 180,
      height: 45,
    },
    {
      src: "/images/perplexity.png",
      alt: "Perplexity",
      width: 180,
      height: 45,
    },
  ];
  return (
    <>
      {showBanner && (
        <Banner
          onClose={() => setShowBanner(false)}
          onClick={handleBannerClick}
          title= "AI Summer Camp 2026 for High School Students"
          subtitle="Hands-on AI Learning for Students: Build apps, master deep learning, and become an AI innovator in just 6 weeks."
        />
      )}


      <GetStarted />

      <section className="w-full mt-2 mb-20 md:mb-24">
        <motion.div
          className="w-full relative"
          initial="hidden"
          animate="visible"
          variants={videoVariants}
        >
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-stretch gap-6 px-4">
            <div className="flex-1 bg-white/80 rounded-2xl p-4 sm:p-6 shadow-lg">
              <h3 className="text-2xl font-bold tracking-tighter sm:text-3xl xl:text-4xl/none mb-6 text-center">
                <span className="text-pink-600">Why </span>{" "}
                <span className="text-black">use Careerlink?</span>
              </h3>
              <div className="relative w-full aspect-video rounded-xl overflow-hidden mt-8">
                <video
                  ref={videoRef}
                  className="w-full h-full object-cover rounded-xl"
                  poster="/thumbnail1.png"
                  controls
                  onPlay={() => {}}
                  onPause={() => {}}
                  onEnded={() => {}}
                >
                  <source src={CAREERLINK_VIDEO_URL} type="video/mp4" />
                </video>
              </div>
            </div>

            <div className="hidden sm:flex items-center">
              <div className="h-full border-l border-gray-200" />
            </div>

            <div className="flex-1 bg-white/80 rounded-2xl p-4 sm:p-6 shadow-lg">
              <h3 className="text-2xl font-bold tracking-tighter sm:text-3xl xl:text-4xl/none mb-6 text-center">
                <span className="text-pink-600">How </span>{" "}
                <span className="text-black">to use it?</span>
              </h3>
              <div className="relative w-full aspect-video rounded-xl overflow-hidden mt-8">
                <video
                  className="w-full h-full object-cover rounded-xl"
                  poster="/thumbnail2.png"
                  controls
                >
                  <source src={EXPLAINER_VIDEO_URL} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>
          </div>
        </motion.div>
      </section>
    </>
  );
}
