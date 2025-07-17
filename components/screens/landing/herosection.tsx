"use client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CAREERLINK_VIDEO_URL } from "@/consts";
import {
  ArrowRight,
  Award,
  BrainCircuit,
  Briefcase,
  CheckCircle,
  Lightbulb,
  Play,
  Plus,
  Sparkles,
  Users
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useRef, useState } from "react";
import TextSwap from "@/components/text-swap";
import Banner from "@/components/banner";
import RequestCircleButton from "../careercircle/request-circle-button";
import RequestCircleForm from "../careercircle/request-circle-form";

export default function Herosection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showBanner, setShowBanner] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };


  const handlePlayClick = () => {
    if (videoRef.current) {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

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
      heading: "The Future Belongs to Those Who Embrace AI — Will You?",
      subtext:
        "AI is Transforming Every Job — Equip Yourself with the Skills to Thrive",
      highlightWords: ["Will", "You", "Future", "AI", "?"],
      duration: 10000,
    },
    {
      heading:
        "Join The Professional Network for AI Enthusiasts, Entrepreneurs, and Leaders.",
      subtext: "Your AI Journey Starts with Peers, Projects and Purpose.",
      highlightWords: [
        "AI",
        "Entrepreneurs",
        "Leaders",
        "Enthusiasts",
      ],
      duration: 10000,
    },
    {
      heading: "Build Career with Clarity and Confidence",
      subtext:
        "Connect with the community, tools, and support for a better way to build your career",
      highlightWords: ["Clarity", "Confidence"],
      duration: 5000,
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
                  <Sparkles className="mr-1 h-4 w-4" /> Human & AI Working
                  Together
                </Badge>
              </motion.div>

              <TextSwap taglines={taglines} />

              <motion.div
                className="flex flex-col space-y-4 md:flex-row md:space-x-4 md:space-y-0"
                initial="hidden"
                animate="visible"
                variants={textVariants}
                transition={{ delay: 0.4 }}
              >
                <Link href="/portal/individual">
                  <Button
                    size="lg"
                    className="bg-pink-600 hover:bg-pink-700 text-lg hover:cursor-pointer h-14 w-full md:w-auto"
                  >
                    Join Platform <ArrowRight className="ml-2" />
                  </Button>
                </Link>
                <Button
                  size="lg"
                  className="border border-pink-600 text-pink-600 hover:bg-pink-50 hover:text-pink-700 h-14 w-full md:w-auto text-lg"
                  onClick={() => setIsDialogOpen(true)}
                  variant="outline"
                >
                  Request Your Ideal Circle
                  <ArrowRight className="ml-2" />
                </Button>
                <RequestCircleForm
                  isOpen={isDialogOpen}
                  onOpenChange={setIsDialogOpen}
                />
              </motion.div>
            </div>

            <div className="-z-20 relative h-[300px] md:h-[600px] scale-95 order-first lg:order-last hidden md:block">
              <motion.div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-5/12 w-[750px] h-[750px] rounded-full bg-gradient-to-b from-pink-100 to-white opacity-80"
                initial="hidden"
                animate="visible"
                custom={{ opacity: 0.8, index: 0 }}
                variants={circleVariants}
              ></motion.div>

              <motion.div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-5/12 w-[600px] h-[600px] rounded-full bg-gradient-to-b from-pink-200 to-white opacity-70"
                initial="hidden"
                animate="visible"
                custom={{ opacity: 0.7, index: 1 }}
                variants={circleVariants}
              ></motion.div>

              <motion.div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-5/12 w-[450px] h-[450px] rounded-full bg-gradient-to-b from-pink-300 to-white opacity-70"
                initial="hidden"
                animate="visible"
                custom={{ opacity: 0.7, index: 2 }}
                variants={circleVariants}
              ></motion.div>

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

              <motion.div
                initial="hidden"
                animate="visible"
                custom={{ index: 0 }}
                variants={avatarVariants}
                className="absolute top-1/12 left-10/12 -translate-x-2/3 -translate-y-4/12"
              >
                <Image
                  src="/images/hero-avatar-1.png"
                  alt="Hero Image"
                  width={70}
                  height={70}
                  className="border-8 border-white rounded-full"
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
                  alt="Hero Image"
                  width={70}
                  height={70}
                  className="border-8 border-white rounded-full"
                />
              </motion.div>

              <motion.div
                className="absolute top-1/3 left-8/12 transform translate-x-6/12 -translate-y-1/12 flex items-center space-x-2 bg-white p-3 rounded-xl shadow-lg"
                initial="hidden"
                animate="visible"
                custom={{ index: 2 }}
                variants={floatingItemVariants}
              >
                <BrainCircuit className="text-pink-600" size={24} />
                <span className="text-sm font-medium">AI Career Assistant</span>
              </motion.div>

              <motion.div
                className="absolute top-7/12 left-2/12 transform -translate-x-10/12 translate-y-5/12 flex items-center space-x-2 bg-white p-3 rounded-xl shadow-lg"
                initial="hidden"
                animate="visible"
                custom={{ index: 3 }}
                variants={floatingItemVariants}
              >
                <Users className="text-blue-600" size={24} />
                <span className="text-sm font-medium">
                  50K+ Community Members
                </span>
              </motion.div>

              <motion.div
                className="absolute top-11/12 right-2/3 transform -translate-x-1/3 -translate-y-6/12 flex items-center space-x-2 bg-white p-3 rounded-xl shadow-lg"
                initial="hidden"
                animate="visible"
                custom={{ index: 4 }}
                variants={floatingItemVariants}
              >
                <Award className="text-green-600" size={24} />
                <span className="text-sm font-medium">5+ Achievements</span>
              </motion.div>

              <motion.div
                className="absolute top-4/12 left-1/12 transform -translate-x-4/12 -translate-y-2/12 flex items-center space-x-2 bg-white p-3 rounded-xl shadow-lg"
                initial="hidden"
                animate="visible"
                custom={{ index: 5 }}
                variants={floatingItemVariants}
              >
                <Briefcase className="text-yellow-600" size={24} />
                <span className="text-sm font-medium">
                  10+ Ideal Jobs Available
                </span>
              </motion.div>

              <motion.div
                className="absolute top-11/12 left-9/12 transform -translate-x-3/12 -translate-y-1/2 flex items-center space-x-2 bg-white p-3 rounded-xl shadow-lg"
                initial="hidden"
                animate="visible"
                custom={{ index: 6 }}
                variants={floatingItemVariants}
              >
                <Lightbulb className="text-purple-600" size={24} />
                <span className="text-sm font-medium">Career Insights</span>
              </motion.div>

              <motion.div
                className="absolute bottom-1/4 left-9/12 transform translate-x-2/12 -translate-y-8/12 flex items-center space-x-2 bg-white p-3 rounded-xl shadow-lg"
                initial="hidden"
                animate="visible"
                custom={{ index: 7 }}
                variants={floatingItemVariants}
              >
                <CheckCircle className="text-teal-600" size={24} />
                <span className="text-sm font-medium">Success Stories</span>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <section className="lg:min-h-screen mt-12 lg:-mt-23">
        <motion.div
          className="aspect-video w-full relative"
          initial="hidden"
          animate="visible"
          variants={videoVariants}
        >
          <video
            ref={videoRef}
            className="object-cover w-full h-full rounded-3xl drop-shadow-3xl border border-amber-600"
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
                className="lg:w-26 lg:h-26 rounded-full bg-black/50 hover:bg-black/70 hover:scale-105 transition-all duration-300 flex items-center justify-center group hover:cursor-pointer pointer-events-auto"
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
