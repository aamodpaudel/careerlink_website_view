"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Users } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import Image from "next/image";
const Avatar_URLS = [
  "/images/hero-avatar-2.png",
  "/images/hero-avatar-1.png",
  "/images/hero-avatar-3.png",
  "/images/hero-avatar-4.png",
];
export default function CareerChargePromo() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="relative overflow-hidden rounded-2xl">
      <div className="absolute inset-0 bg-gradient-to-br from-pink-50 via-pink-100 to-white">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#e879f9_1px,transparent_1px)] [background-size:20px_20px]" />
      </div>

      <div className="absolute top-10 left-10 w-20 h-20 rounded-full bg-pink-200/30 blur-xl" />
      <div className="absolute bottom-10 right-10 w-32 h-32 rounded-full bg-pink-300/20 blur-xl" />

      <div className="relative min-h-[60vh] flex items-center justify-center px-4 py-16 sm:py-24">
        <div className="max-w-3xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-gray-900"
          >
            Take charge of your career in{" "}
            <span className="relative inline-block">
              <span className="relative z-10 text-pink-600">minutes!</span>
              <motion.span
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="absolute bottom-2 left-0 h-3 bg-pink-200/60 -z-10"
              />
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-8"
          >
            <p className="text-xl leading-8 text-gray-700">
              Join <span className="font-semibold text-pink-700">50000+</span>{" "}
              professionals using Careerlink to take the next big step.
            </p>

            <div className="flex items-center justify-center mt-6 space-x-2">
              <div className="flex -space-x-2">
                {Avatar_URLS.map((src, index) => (
                  <Image
                    key={index}
                    src={src}
                    width={40}
                    height={40}
                    alt={`user${index + 1}`}
                    className="rounded-full w-auto h-8 border-2 border-white shadow-md"
                  />
                ))}
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <Users className="w-4 h-4 mr-1" />
                <span>Trusted by teams at Google, Microsoft & more</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="mt-10"
          >
            <Link href="https://gps.careerlink.ai/careergps">
              <Button
                size="lg"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                className="hover:cursor-pointer relative group mt-6 bg-pink-600 hover:bg-pink-700 text-lg h-14 px-8 shadow-lg shadow-pink-500/20 hover:shadow-pink-500/40 transition-all duration-300 rounded-2xl"
              >
                <span className="relative z-10 flex items-center">
                  Try CareerGPS for Free
                  <motion.div
                    animate={{ x: isHovered ? 5 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ArrowRight className="ml-2" />
                  </motion.div>
                </span>
                <span className="absolute inset-0 w-full h-full transition-all duration-300 bg-gradient-to-r from-pink-600 to-pink-500 group-hover:opacity-0" />
                <span className="absolute inset-0 w-full h-full transition-all duration-300 bg-gradient-to-r from-pink-700 to-pink-600 opacity-0 group-hover:opacity-100" />
              </Button>
            </Link>

            <p className="mt-4 text-sm text-gray-500">
              No credit card required • Cancel anytime
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
