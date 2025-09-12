"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CAREERLINK_VIDEO_URL, COMMUNITY_URL } from "@/consts";
import { Play, TrendingUp, Users, Zap } from "lucide-react";
import { motion } from "framer-motion";
import { useRef, useState } from "react";
import GetStarted from "./getstarted";
import Link from "next/link";

export default function HeroSectionBanner() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlayClick = () => {
    if (videoRef.current) {
      videoRef.current.play();
      setIsPlaying(true);
    }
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
      icon: Users,
      value: "40K+",
      label: "Already assessed their proficiency",
      color: "bg-pink-600/10 text-pink-600",
    },
    {
      icon: Zap,
      value: "30+",
      label: "Real-world AI use cases",
      color: "bg-green-600/10 text-green-600",
    },
    {
      icon: TrendingUp,
      value: "100+",
      label: "Career Circles completed",
      color: "bg-blue-600/10 text-blue-600",
    },
  ];
  return (
    <>
      {/* Hero Section */}
      <section className="pt-16 pb-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left side */}
            <div className="space-y-8">
              <div className="space-y-6">
                <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight text-balance">
                  Future-proof your{" "}
                  <span className=" text-pink-600">Career</span> with
                  <span className=" text-pink-600"> AI</span>
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Learn in Circles. Build practical solutions. Apply AI for
                  everyday tasks. Join the next generation of AI-powered
                  professionals.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  asChild
                  size="lg"
                  className="bg-pink-600 hover:bg-pink-700 text-white px-8 py-3 font-medium"
                >
                  <Link
                    href={COMMUNITY_URL + "/circles"}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Enroll in a Circle
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-gray-300 text-gray-700 hover:bg-gray-50 px-8 py-3 font-medium bg-transparent"
                >
                  <Link
                    href="/apply-aitraining"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Apply for AI Training
                  </Link>
                </Button>
              </div>
            </div>

            {/* Right side box */}
            <div className="relative">
              <div className="relative bg-gray-50 rounded-3xl p-8  border border-gray-20 transition-all duration-500">
                <div className="absolute inset-0 bg-gradient-to-r from-pink-600/20 via-green-600/20 to-blue-600/20 rounded-3xl blur-xl -z-10" />

                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-foreground text-lg">
                        Accelerate Your Career with AI
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Learn. Apply. Grow. Join thousands advancing their
                        future.
                      </p>
                    </div>
                    <Badge className="bg-pink-600/10 text-pink-600 border-pink-600/20 px-3 py-1">
                      Active
                    </Badge>
                  </div>

                  <div className="space-y-4">
                    {statsData.map((stat, index) => (
                      <div
                        key={index}
                        className="flex items-center space-x-4 p-4 bg-background/60 rounded-2xl border border-border/30 transition-all duration-300 group"
                      >
                        <div
                          className={`w-8 h-8 flex items-center justify-center rounded-2xl ${stat.color} group-hover:scale-110 transition-transform duration-300`}
                        >
                          <stat.icon className="w-4 h-4" />
                        </div>
                        <div className="flex-1">
                          <p className="text-md font-bold text-foreground">
                            {stat.value}
                          </p>
                          <p className="text-sm font-medium text-muted-foreground">
                            {stat.label}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <GetStarted />

      {/* Video Section */}
      <section className="w-full md:min-h-screen flex items-center justify-center">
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
