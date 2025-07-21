"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface TaglineWithPrefix {
  staticPrefix: string;
  dynamicText: string;
  subtext: string;
  highlightWords: string[];
  duration: number;
}

interface TextSwapWithPrefixProps {
  taglines: TaglineWithPrefix[];
}

export default function TextSwapWithPrefix({
  taglines,
}: TextSwapWithPrefixProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % taglines.length);
    }, taglines[currentIndex].duration);

    return () => clearInterval(interval);
  }, [currentIndex, taglines]);

  const currentTagline = taglines[currentIndex];

  const highlightText = (text: string, highlightWords: string[]) => {
    if (!highlightWords.length) return text;

    const regex = new RegExp(`\\b(${highlightWords.join("|")})\\b`, "gi");
    const parts = text.split(regex);

    return parts.map((part, index) => {
      const isHighlighted = highlightWords.some(
        (word) => word.toLowerCase() === part.toLowerCase()
      );
      return isHighlighted ? (
        <span
          key={index}
          className="bg-pink-600 bg-clip-text text-transparent font-bold"
        >
          {part}
        </span>
      ) : (
        part
      );
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="space-y-6"
    >
      <div className="space-y-4">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl md:text-6xl lg:text-6xl leading-[1.1]">
          <span className="block text-slate-800 font-medium text-[0.6em]">
            {highlightText(currentTagline.staticPrefix, [])}
          </span>
          <AnimatePresence mode="wait">
            <motion.span
              key={currentIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="block mt-2 text-[0.8em]"
            >
              {highlightText(
                currentTagline.dynamicText,
                currentTagline.highlightWords
              )}
            </motion.span>
          </AnimatePresence>
        </h1>

        <AnimatePresence mode="wait">
          <motion.p
            key={`subtext-${currentIndex}`}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="text-xl text-gray-600 max-w-3xl leading-relaxed"
          >
            {currentTagline.subtext}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* Progress indicator */}
      <div className="flex space-x-2">
        {taglines.map((_, index) => (
          <motion.div
            key={index}
            className={`h-1 rounded-full transition-all duration-300 ${
              index === currentIndex
                ? "bg-pink-600  w-8"
                : "bg-gray-300 w-2"
            }`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 + index * 0.1 }}
          />
        ))}
      </div>
    </motion.div>
  );
}
