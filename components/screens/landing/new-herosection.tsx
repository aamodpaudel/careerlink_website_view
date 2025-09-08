"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CAREERLINK_VIDEO_URL, COMMUNITY_URL } from "@/consts";
import {
  Play,
  Target,
  Search,
  Users,
  Briefcase,
} from "lucide-react";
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


  return (
    <>
      {/* Hero Section */}
      <section className="pt-16 pb-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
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

            <div className="relative">
              <div className="relative bg-gray-50 rounded-2xl p-8 border border-gray-200">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center">
                        <Search className="h-5 w-5 text-pink-600" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">
                          Unlock Your Career Potential with AI
                        </p>
                        <p className="text-sm text-gray-500">
                          Master AI skills and accelerate your professional
                          growth.
                        </p>
                      </div>
                    </div>
                    <Badge className="bg-pink-100 text-pink-800">Active</Badge>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center space-x-3 p-3 bg-white rounded-lg border border-gray-100">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <Users className="h-4 w-4 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">
                          Try AI Readiness Assessment
                        </p>
                        <p className="text-xs text-gray-500">
                          40000+ already assessed their proficiency
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3 p-3 bg-white rounded-lg border border-gray-100">
                      <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                        <Target className="h-4 w-4 text-purple-600" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">
                          Select AI Use Cases
                        </p>
                        <p className="text-xs text-gray-500">
                          30+ real-world scenarios to choose from
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3 p-3 bg-white rounded-lg border border-gray-100">
                      <div className="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center">
                        <Briefcase className="h-4 w-4 text-pink-600" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">
                          Enroll in Career Circles
                        </p>
                        <p className="text-xs text-gray-500">
                          100+ cohorts completed so far
                        </p>
                      </div>
                    </div>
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
