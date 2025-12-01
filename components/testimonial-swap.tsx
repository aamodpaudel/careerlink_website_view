"use client";
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "./ui/card";
import { Quote } from "lucide-react";
import Image from "next/image";

export type TestimonialData = {
  quote: string;
  name: string;
  position: string;
  organization_affiliation?: string;
  image: string;
  duration?: number;
};

export function TestimonialSwap({
  testimonials,
  autoSwap = true,
  swapInterval = 6000,
}: {
  testimonials: TestimonialData[];
  autoSwap?: boolean;
  swapInterval?: number;
}) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!autoSwap || testimonials.length <= 1) return;

    const currentDuration = testimonials[currentIndex].duration || swapInterval;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, currentDuration);

    return () => clearInterval(interval);
  }, [testimonials.length, currentIndex, testimonials, autoSwap, swapInterval]);

  const goToTestimonial = (index: number) => {
    setCurrentIndex(index);
  };

  if (!testimonials.length) return null;

  return (
    <div className="w-full max-w-4xl mx-auto">
      <Card className="bg-white border-0 shadow-lg overflow-hidden">
        <CardContent className="p-0">
          <div className="relative min-h-[400px] flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="w-full p-8 md:p-12"
              >
                <div className="flex flex-col md:flex-row items-center gap-8">
                  {/* Quote Section */}
                  <div className="flex-1 space-y-6">
                    <div className="relative">
                      <Quote className="h-8 w-8 text-pink-600 mb-4" />
                      <blockquote className="text-lg md:text-xl text-gray-800 leading-relaxed font-medium">
                        &ldquo;{testimonials[currentIndex].quote}&rdquo;
                      </blockquote>
                    </div>
                    
                    <div className="space-y-2">
                      <h4 className="text-xl font-bold text-gray-900">
                        {testimonials[currentIndex].name}
                      </h4>
                      <p className="text-muted-foreground text-base">
                        {testimonials[currentIndex].position}
                      </p>
                      {testimonials[currentIndex].organization_affiliation && (
                        <p className="text-pink-600 text-sm font-medium">
                          {testimonials[currentIndex].organization_affiliation}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Image Section */}
                  <div className="flex-shrink-0">
                    <div className="relative w-32 h-32 md:w-40 md:h-40">
                      <Image
                        src={testimonials[currentIndex].image}
                        alt={testimonials[currentIndex].name}
                        fill
                        className="rounded-full object-cover border-4 border-pink-100"
                        sizes="(max-width: 768px) 128px, 160px"
                      />
                      <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-pink-600/10 to-transparent"></div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Dots */}
            {testimonials.length > 1 && (
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
                <div className="flex space-x-2">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => goToTestimonial(index)}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${
                        index === currentIndex
                          ? "bg-pink-600 scale-110"
                          : "bg-gray-300 hover:bg-pink-300"
                      }`}
                      aria-label={`Go to testimonial ${index + 1}`}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default function TestimonialSection({
  testimonials,
  title = "What Our Community Says",
  subtitle = "Hear from professionals who have transformed their careers with Careerlink",
  autoSwap = true,
  swapInterval = 6000,
}: {
  testimonials: TestimonialData[];
  title?: string;
  subtitle?: string;
  autoSwap?: boolean;
  swapInterval?: number;
}) {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-gray-900 md:text-5xl">
            {title.split(" ").map((word, index) => (
              <span
                key={index}
                className={
                  word.toLowerCase().includes("community") ||
                  word.toLowerCase().includes("says") ||
                  word.toLowerCase().includes("testimonials")
                    ? "text-pink-600"
                    : ""
                }
              >
                {word}{" "}
              </span>
            ))}
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-600">{subtitle}</p>
        </div>

        <div className="flex justify-center">
          <TestimonialSwap
            testimonials={testimonials}
            autoSwap={autoSwap}
            swapInterval={swapInterval}
          />
        </div>
      </div>
    </section>
  );
}