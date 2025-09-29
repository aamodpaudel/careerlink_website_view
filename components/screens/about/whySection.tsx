import React from "react";
import { Heart } from "lucide-react";
import Image from "next/image";

export default function WhySection() {
  return (
    <section className="px-6 md:px-12 py-6 md:py-10 flex flex-col items-center justify-center gap-6 rounded-2xl">
      <div className="text-center">
        <div className="flex justify-center mb-4">
          <Heart className="text-pink-600 h-10 w-10 animate-bounce" />
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight tracking-tighter max-w-2xl">
          Why We Started <span className="text-pink-600">Careerlink</span>?
        </h1>
        <p className="text-lg md:text-xl text-gray-600 mt-4">A Journey We All Share</p>
      
        <div className="w-full max-w-3xl mx-auto mt-6 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent" />
      </div>
    </section>
  );
}
