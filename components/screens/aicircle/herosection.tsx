import { Button } from "@/components/ui/button";
import { COMMUNITY_URL } from "@/consts";
import {
  ArrowRight,
  Zap,
  Star,
  Target,
  Lightbulb,
  Code,
  Sparkles,
  Circle,
} from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Decorative Icons */}
      <div className="absolute inset-0 pointer-events-none hidden lg:block">
        {/* Lightning bolt - top right */}
        <div className="absolute top-16 right-20 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
          <Zap className="w-6 h-6 text-blue-600" />
        </div>

        {/* Star - top left */}
        <div className="absolute top-32 left-16 w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
          <Star className="w-5 h-5 text-purple-600 fill-current" />
        </div>

        {/* Target - middle right */}
        <div className="absolute top-1/2 right-32 w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
          <Target className="w-5 h-5 text-green-600" />
        </div>

        {/* Lightbulb - bottom right */}
        <div className="absolute bottom-32 right-16 w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
          <Lightbulb className="w-6 h-6 text-yellow-600" />
        </div>

        {/* Code icon - middle left */}
        <div className="absolute top-1/2 left-20 w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center">
          <Code className="w-5 h-5 text-pink-600" />
        </div>

        {/* Sparkle - bottom left */}
        <div className="absolute bottom-40 left-32 w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
          <Sparkles className="w-4 h-4 text-orange-600" />
        </div>

        {/* Additional decorative elements */}
        <div className="absolute top-20 left-1/3 w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center">
          <Circle className="w-2 h-2 text-indigo-600 fill-current" />
        </div>

        <div className="absolute bottom-20 right-1/3 w-8 h-8 bg-teal-100 rounded-full flex items-center justify-center">
          <Circle className="w-3 h-3 text-teal-600 fill-current" />
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen px-4">
        <div className="text-center max-w-4xl mx-auto">
          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            <span className="text-balance">
              Circles: Learn <span className=" text-pink-600">AI</span> Together
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
            A Circle is a tight-knit cohort where you solve real use cases with
            peers, guided by a Circle Leader. Every Circle starts with a use
            case—so you learn by doing.
          </p>

          {/* Decorative line */}
          <div className="w-16 h-1 bg-pink-600 mx-auto mb-12 rounded-full"></div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              asChild
              size="lg"
              className="bg-pink-600 hover:bg-pink-700 text-white px-8 py-6 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200 w-full md:w-auto"
            >
              <Link href={COMMUNITY_URL + "/circles"}>
                Find Your Circles
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-2 border-pink-600 text-pink-600 hover:text-pink-600 px-8 py-6 text-lg font-semibold transition-all duration-200 hover:bg-pink-50 w-full md:w-auto"
            >
              <Link href={COMMUNITY_URL + "/circles"}>
                Become a Circle Leader
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
