"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CAREERLINK_VIDEO_URL, COMMUNITY_URL } from "@/consts";
import {
  ArrowRight,
  Award,
  BrainCircuit,
  Briefcase,
  CheckCircle,
  Lightbulb,
  Sparkles,
  Users,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useRef, useState } from "react";
import TextSwapWithPrefix from "@/components/test-swap-with-prefix";
import Banner from "@/components/banner";

export default function HeroSectionUpdated() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [showBanner, setShowBanner] = useState(true);

  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  // play handler intentionally removed (video uses native controls)

  const handleBannerClick = () => {
    window.open("https://careerlink.ai/aisummercamp", "_blank");
  };

  const circleVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: (custom: { opacity: number; index: number }) => ({
      scale: 1,
      opacity: custom.opacity,
      transition: {
        delay: 0.5 + custom.index * 0.2,
        duration: 0.5,
        type: "spring",
        stiffness: 100,
      },
    }),
  };

  const heroImageVariants = {
    hidden: { opacity: 0, scale: 0.7 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        delay: 0.2,
        duration: 0.8,
        type: "spring",
        stiffness: 70,
      },
    },
  };

  const avatarVariants = {
    hidden: { opacity: 0 },
    visible: (custom: { index: number }) => ({
      opacity: 1,
      transition: {
        delay: 1.2 + custom.index * 0.15,
        duration: 0.5,
      },
    }),
  };

  const floatingItemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: (custom: { index: number }) => ({
      opacity: 1,
      scale: 1,
      transition: {
        delay: 1.2 + custom.index * 0.15,
        duration: 0.5,
        type: "spring",
        stiffness: 120,
      },
    }),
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

  const taglines = [
    {
      staticPrefix: "We help Individuals,",
      dynamicText: "Embrace the AI revolution and thrive in the future of work",
      subtext:
        "AI is transforming every job — equip yourself with the skills, network, and confidence to lead the change.",
      highlightWords: ["AI", "revolution", "thrive", "future"],
      duration: 8000,
    },
    {
      staticPrefix: "We help Individuals,",
      dynamicText: "Join network of AI enthusiasts, entrepreneurs, and leaders",
      subtext:
        "Your AI journey starts with peers, projects, and purpose in our vibrant community.",
      highlightWords: ["AI", "entrepreneurs", "leaders", "enthusiasts"],
      duration: 8000,
    },
    {
      staticPrefix: "We help Individuals,",
      dynamicText: "Build careers with clarity and confidence",
      subtext:
        "Connect with the community, tools, and support for a better way to build your career in the AI era.",
      highlightWords: ["clarity", "confidence", "careers"],
      duration: 6000,
    },
    {
      staticPrefix: "We help Individuals,",
      dynamicText: "Unlock their potential through AI-powered career guidance",
      subtext:
        "Discover personalized pathways, skill development, and opportunities tailored to your unique goals.",
      highlightWords: ["unlock", "potential", "AI-powered", "guidance"],
      duration: 7000,
    },
  ];

  return (
    <>
      {showBanner && (
        <Banner
          onClose={() => setShowBanner(false)}
          onClick={handleBannerClick}
          title="🚀 AI Summer Camp: Pioneers Academy for High School"
          subtitle="Hands-on AI Bootcamp for Students: Build apps, master deep learning, and become an AI innovator in just 4 weeks."
        />
      )}

      <section className="relative md:min-h-screen pt-8 flex md:items-center overflow-hidden">
        <div className="relative">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
            <div className="flex flex-col justify-center space-y-8">
              <motion.div
                initial="hidden"
                animate="visible"
                variants={textVariants}
              >
                <Badge
                  variant="secondary"
                  className="w-fit bg-amber-50 text-amber-600 hover:bg-amber-50 text-sm"
                >
                  <Sparkles className="mr-2 h-4 w-4" />
                  Human & AI Working Together
                </Badge>
              </motion.div>

              <TextSwapWithPrefix taglines={taglines} />

              <motion.div
                className="flex flex-col space-y-4 md:flex-row md:space-x-4 md:space-y-0"
                initial="hidden"
                animate="visible"
                variants={textVariants}
                transition={{ delay: 0.6 }}
              >
                <Link href={COMMUNITY_URL}>
                  <Button
                    size="lg"
                    className="bg-pink-600 hover:bg-pink-700 text-lg hover:cursor-pointer h-14 w-full md:w-auto shadow-lg"
                  >
                    Join Platform
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>

                <Link href="/apply-aitraining">
                  <Button
                    size="lg"
                    className="border-2 border-pink-600 text-pink-600 hover:bg-gradient-to-r hover:from-pink-50 hover:to-purple-50 h-14 w-full md:w-auto text-lg hover:text-pink-600"
                    variant="outline"
                  >
                    Request for AI Training
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </motion.div>
            </div>

            <div className="-z-20 relative h-[300px] md:h-[600px] scale-95 order-first lg:order-last hidden md:block">
              {/* Gradient circles with enhanced colors */}
              <motion.div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-5/12 w-[750px] h-[750px] rounded-full bg-gradient-to-b from-pink-100 via-purple-50 to-white opacity-80"
                initial="hidden"
                animate="visible"
                custom={{ opacity: 0.8, index: 0 }}
                variants={circleVariants}
              ></motion.div>

              <motion.div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-5/12 w-[600px] h-[600px] rounded-full bg-gradient-to-b from-pink-200 via-purple-100 to-white opacity-70"
                initial="hidden"
                animate="visible"
                custom={{ opacity: 0.7, index: 1 }}
                variants={circleVariants}
              ></motion.div>

              <motion.div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-5/12 w-[450px] h-[450px] rounded-full bg-gradient-to-b from-pink-300 via-purple-200 to-white opacity-70"
                initial="hidden"
                animate="visible"
                custom={{ opacity: 0.7, index: 2 }}
                variants={circleVariants}
              ></motion.div>

              {/* Hero image */}
              <motion.div
                initial="hidden"
                animate="visible"
                variants={heroImageVariants}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
              >
                <Image
                  src="/images/hero-girl-min.png"
                  alt="Hero Image"
                  width={400}
                  height={400}
                />
              </motion.div>

              {/* Avatar images with enhanced styling */}
              <motion.div
                initial="hidden"
                animate="visible"
                custom={{ index: 0 }}
                variants={avatarVariants}
                className="absolute top-1/12 left-10/12 -translate-x-2/3 -translate-y-4/12"
              >
                <Image
                  src="/images/hero-avatar-1.png"
                  alt="Hero Avatar 1"
                  width={70}
                  height={70}
                  className="border-4 border-white rounded-full shadow-lg"
                />
              </motion.div>

              <motion.div
                initial="hidden"
                animate="visible"
                custom={{ index: 1 }}
                variants={avatarVariants}
                className="absolute top-1/12 right-9/12 -translate-x-1/6 -translate-y-4/12"
              >
                <Image
                  src="/images/hero-avatar-2.png"
                  alt="Hero Avatar 2"
                  width={70}
                  height={70}
                  className="border-4 border-white rounded-full shadow-lg"
                />
              </motion.div>

              {/* Floating elements with enhanced styling */}
              <motion.div
                className="absolute top-1/3 left-8/12 transform translate-x-6/12 -translate-y-1/12 flex items-center space-x-2 bg-white p-3 rounded-xl shadow-lg border border-pink-100 hover:shadow-xl transition-shadow duration-300"
                initial="hidden"
                animate="visible"
                custom={{ index: 2 }}
                variants={floatingItemVariants}
              >
                <BrainCircuit className="text-pink-600" size={24} />
                <span className="text-sm font-medium text-gray-700">
                  AI Career Assistant
                </span>
              </motion.div>

              <motion.div
                className="absolute top-7/12 left-2/12 transform -translate-x-10/12 translate-y-5/12 flex items-center space-x-2 bg-white p-3 rounded-xl shadow-lg border border-blue-100 hover:shadow-xl transition-shadow duration-300"
                initial="hidden"
                animate="visible"
                custom={{ index: 3 }}
                variants={floatingItemVariants}
              >
                <Users className="text-blue-600" size={24} />
                <span className="text-sm font-medium text-gray-700">
                  50K+ Community Members
                </span>
              </motion.div>

              <motion.div
                className="absolute top-11/12 right-2/3 transform -translate-x-1/3 -translate-y-6/12 flex items-center space-x-2 bg-white p-3 rounded-xl shadow-lg border border-green-100 hover:shadow-xl transition-shadow duration-300"
                initial="hidden"
                animate="visible"
                custom={{ index: 4 }}
                variants={floatingItemVariants}
              >
                <Award className="text-green-600" size={24} />
                <span className="text-sm font-medium text-gray-700">
                  5+ Achievements
                </span>
              </motion.div>

              <motion.div
                className="absolute top-4/12 left-1/12 transform -translate-x-4/12 -translate-y-2/12 flex items-center space-x-2 bg-white p-3 rounded-xl shadow-lg border border-yellow-100 hover:shadow-xl transition-shadow duration-300"
                initial="hidden"
                animate="visible"
                custom={{ index: 5 }}
                variants={floatingItemVariants}
              >
                <Briefcase className="text-yellow-600" size={24} />
                <span className="text-sm font-medium text-gray-700">
                  10+ Ideal Jobs Available
                </span>
              </motion.div>

              <motion.div
                className="absolute top-11/12 left-9/12 transform -translate-x-3/12 -translate-y-1/2 flex items-center space-x-2 bg-white p-3 rounded-xl shadow-lg border border-purple-100 hover:shadow-xl transition-shadow duration-300"
                initial="hidden"
                animate="visible"
                custom={{ index: 6 }}
                variants={floatingItemVariants}
              >
                <Lightbulb className="text-purple-600" size={24} />
                <span className="text-sm font-medium text-gray-700">
                  Career Insights
                </span>
              </motion.div>

              <motion.div
                className="absolute bottom-1/4 left-9/12 transform translate-x-2/12 -translate-y-8/12 flex items-center space-x-2 bg-white p-3 rounded-xl shadow-lg border border-teal-100 hover:shadow-xl transition-shadow duration-300"
                initial="hidden"
                animate="visible"
                custom={{ index: 7 }}
                variants={floatingItemVariants}
              >
                <CheckCircle className="text-teal-600" size={24} />
                <span className="text-sm font-medium text-gray-700">
                  Success Stories
                </span>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <section className="lg:min-h-screen mt-12 lg:-mt-23">
        <motion.div
          className="w-full relative"
          initial="hidden"
          animate="visible"
          variants={videoVariants}
        >
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-stretch gap-6">
            {/* Left: Why use Careerlink? */}
            <div className="flex-1 bg-white/80 rounded-2xl p-4 md:p-6 shadow-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Why use Careerlink?</h3>
              <div className="relative w-full aspect-video rounded-xl overflow-hidden">
                <video
                  ref={videoRef}
                  className="w-full h-full object-cover rounded-xl"
                  poster="/images/landing-thumbnail.png"
                  controls
                  onPlay={() => {}}
                  onPause={() => {}}
                  onEnded={() => {}}
                >
                  <source src={CAREERLINK_VIDEO_URL} type="video/mp4" />
                </video>
              </div>
            </div>

            {/* Divider for medium+ screens */}
            <div className="hidden sm:flex items-center">
              <div className="h-full border-l border-gray-200" />
            </div>

            {/* Right: How to use it? */}
            <div className="flex-1 bg-white/80 rounded-2xl p-4 md:p-6 shadow-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">How to use it?</h3>
              <div className="relative w-full aspect-video rounded-xl overflow-hidden">
                <video
                  className="w-full h-full object-cover rounded-xl"
                  poster="/images/landing-thumbnail.png"
                  controls
                >
                  <source src="/explainer_video.mov" type="video/mp4" />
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
