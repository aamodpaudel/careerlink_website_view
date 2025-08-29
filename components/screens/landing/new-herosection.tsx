"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CAREERLINK_VIDEO_URL } from "@/consts";
import {
  ArrowRight,
  Play,
  Brain,
  Zap,
  Target,
  Sparkles,
  Rocket,
  Star,
  Code,
  Lightbulb,
} from "lucide-react";
import { motion } from "framer-motion";
import { useRef, useState } from "react";
import Banner from "@/components/banner";
import GetStarted from "./getstarted";

export default function HeroSectionBanner() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showBanner, setShowBanner] = useState(true);

  const handlePlayClick = () => {
    if (videoRef.current) {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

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

  const floatingIcons = [
    { Icon: Brain, delay: 0, x: "10%", y: "20%" },
    { Icon: Zap, delay: 0.5, x: "85%", y: "15%" },
    { Icon: Target, delay: 1, x: "15%", y: "70%" },
    { Icon: Sparkles, delay: 1.5, x: "80%", y: "65%" },
    { Icon: Rocket, delay: 2, x: "5%", y: "45%" },
    { Icon: Star, delay: 2.5, x: "90%", y: "40%" },
    { Icon: Code, delay: 3, x: "20%", y: "85%" },
    { Icon: Lightbulb, delay: 3.5, x: "75%", y: "80%" },
  ];
  const ICON_COLORS = [
    { bg: "bg-pink-50", border: "border-pink-400", text: "text-pink-600" },
    { bg: "bg-blue-50", border: "border-blue-400", text: "text-blue-600" },
    { bg: "bg-green-50", border: "border-green-400", text: "text-green-600" },
    {
      bg: "bg-yellow-50",
      border: "border-yellow-400",
      text: "text-yellow-600",
    },
    {
      bg: "bg-purple-50",
      border: "border-purple-400",
      text: "text-purple-600",
    },
    {
      bg: "bg-indigo-50",
      border: "border-indigo-400",
      text: "text-indigo-600",
    },
  ];

  const iconVariants = {
    animate: {
      y: [-10, 10, -10],
      rotate: [0, 5, -5, 0],
      scale: [1, 1.1, 1],
      transition: {
        duration: 6,
        repeat: Number.POSITIVE_INFINITY,
        ease: "easeInOut",
      },
    },
  };

  return (
    <>
      {/* Top Banner */}
      {showBanner && (
        <Banner
          onClose={() => setShowBanner(false)}
          onClick={handleBannerClick}
          title="🚀 AI Summer Camp: Pioneers Academy for High School"
          subtitle="Hands-on AI Bootcamp for Students: Build apps, master deep learning, and become an AI innovator in just 4 weeks."
        />
      )}

      {/* Hero Section */}
      <div
        className="relative px-4 py-20 flex flex-col items-center justify-center sm:min-h-screen 
        bg-white overflow-hidden"
      >
        {/* Floating Icons */}
        {floatingIcons.map(({ Icon, delay, x, y }, index) => {
          const color = ICON_COLORS[index % ICON_COLORS.length];

          return (
            <motion.div
              key={index}
              className="absolute pointer-events-none"
              style={{ left: x, top: y }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay, duration: 1 }}
            >
              <motion.div
                variants={iconVariants}
                animate="animate"
                className={`flex items-center justify-center 
                   w-10 h-10 md:w-12 md:h-12 rounded-full -z-50
                   ${color.bg} ${color.border} shadow-md`}
              >
                <Icon className={`w-5 h-5 md:w-6 md:h-6 ${color.text}`} />
              </motion.div>
            </motion.div>
          );
        })}

        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-96 h-96 md:w-[600px] md:h-[600px] rounded-full border border-pink-100 opacity-30"></div>
          <div className="absolute w-64 h-64 md:w-96 md:h-96 rounded-full border border-pink-200 opacity-40"></div>
          <div className="absolute w-32 h-32 md:w-48 md:h-48 rounded-full border border-pink-300 opacity-50"></div>
        </div>

        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle, #ec4899 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          ></div>
        </div>

        <div className="max-w-4xl mx-auto text-center space-y-8 relative z-10">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Badge
              variant="secondary"
              className="bg-pink-50 text-pink-600 hover:bg-pink-50 border-pink-200 shadow-sm"
            >
              ✨ AI-Powered Career Development
            </Badge>
          </motion.div>

          {/* Heading */}
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold text-balance">
              Future-Proof Your <span className="text-pink-600">Career</span>{" "}
              with <span className="text-pink-600">AI</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto text-pretty">
              Learn in Circles. Build practical solutions. Apply AI for everyday
              tasks.
            </p>
            <div className="w-16 h-1 bg-pink-600 mx-auto rounded-full"></div>
          </motion.div>

          {/* Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Button
              size="lg"
              className="bg-pink-600 hover:bg-pink-700 text-white px-8 py-6 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200 w-full sm:w-auto"
            >
              Enroll in a circle
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-2 border-pink-600 text-pink-600 hover:bg-pink-50 px-8 py-6 text-lg font-semibold transition-all duration-200 bg-transparent hover:text-pink-700 w-full sm:w-auto"
            >
              Upskill My Organization
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </motion.div>
        </div>
      </div>
      <GetStarted />
      {/* Video Section */}
      <section className="w-full min-h-screen flex items-center justify-center">
        <motion.div
          className="relative w-full h-full aspect-video md:aspect-auto"
          initial="hidden"
          animate="visible"
          variants={videoVariants}
        >
          <video
            ref={videoRef}
            className="w-full h-full object-cover rounded-2xl"
            poster="/images/landing-thumbnail.png"
            controls
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onEnded={() => setIsPlaying(false)}
          >
            <source src={CAREERLINK_VIDEO_URL} type="video/mp4" />
          </video>

          {!isPlaying && (
            <div className="absolute inset-0 flex items-center justify-center rounded-3xl pointer-events-none">
              <Button
                onClick={handlePlayClick}
                className="lg:w-26 lg:h-26 rounded-full bg-black/50 hover:bg-black/70 hover:scale-105 transition-all duration-300 flex items-center justify-center group hover:cursor-pointer pointer-events-auto shadow-2xl"
              >
                <Play
                  size={48}
                  className="text-white fill-white group-hover:text-white md:scale-200"
                />
              </Button>
            </div>
          )}
        </motion.div>
      </section>
    </>
  );
}
