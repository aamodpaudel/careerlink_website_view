"use client";

import {
  CAREERLINK_VIDEO_URL,
  EXPLAINER_VIDEO_URL,
} from "@/consts";

import { motion } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import GetStarted from "./getstarted";
import Link from "next/link";
import { BookOpen, Users, Briefcase } from "lucide-react";
// Removed icon imports for Learn.Apply.Grow stats; using numeric text instead

export default function HeroSectionBanner() {
  const videoRef = useRef<HTMLVideoElement>(null);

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
      title: "Need Interns for R&D Projects",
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
                  Learn in expert-led circles, apply AI to everyday tasks, &
                  join the next generation of AI-powered professionals today.
                </p>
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
                        Our Impact in Numbers
                      </p>
                    </div>
                  </div>

                  <div className="">
                    {statsData.map((stat, index) => (
                      <div
                        key={index}
                        className="flex items-center space-x-4 p-4 bg-background/60 rounded-2xl border border-border/30 transition-all duration-300 group"
                      >
                        <div
                          className={`inline-flex items-center justify-center rounded-2xl bg-white border border-pink-600 text-pink-600 px-3 py-1.5 min-w-[64px] font-semibold transition-colors duration-300 group-hover:bg-pink-50`}
                        >
                          <span className="text-sm">{stat.value}</span>
                        </div>
                        <div className="flex-1">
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

      {/* Quick Actions Section */}
      <section className="py-12 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Get <span className="text-pink-600">Started</span> with Careerlink
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {quickActionsData.map((action, index) => {
              const Icon = action.icon;
              return (
                <a
                  key={index}
                  href={action.href}
                  className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl hover:border-pink-200 transition-all duration-300 group flex flex-col cursor-pointer"
                >
                  <div className="mb-4">
                    <div className="w-14 h-14 bg-pink-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-pink-600 transition-colors duration-300">
                      <Icon className="w-7 h-7 text-pink-600 group-hover:text-white transition-colors duration-300" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {action.title}
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed flex-grow">
                    {action.description}
                  </p>
                  <span className="text-pink-600 font-semibold text-lg hover:text-pink-700 inline-flex items-center group/link mt-auto">
                    Learn More
                    <svg
                      className="w-5 h-5 ml-2 group-hover/link:translate-x-1 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Backed by Section */}
      <section className="w-full py-5 md:py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            {/* <h3 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6 text-gray-900">
              <span className="text-pink-600">Backed</span> by
            </h3> */}
            <p className="text-lg md:text-xl  text-gray-600 mb-8">
              Our platform is supported by leading companies and programs in the
              AI industry.
            </p>
            <div className="flex items-center justify-center gap-12 md:gap-16 flex-wrap">
              {backedByData.map((company, index) => (
                <div key={index} className="group cursor-pointer">
                  <div className="bg-white rounded-xl p-4 md:p-6 lg:p-8 shadow-sm border border-gray-100 hover:shadow-md hover:border-gray-200 transition-all duration-300 group-hover:scale-105">
                    <Image
                      src={company.src}
                      alt={company.alt}
                      width={company.width}
                      height={company.height}
                      className="h-20 lg:h-24 w-auto object-contain opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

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
