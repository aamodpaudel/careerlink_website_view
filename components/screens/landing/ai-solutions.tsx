import {
  ArrowRight,
  GraduationCap,
  Code,
  Rocket,
  BookOpen,
  Heart,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const categories = [
  {
    title: "High Schoolers",
    description:
      "Navigate college applications, career planning, and future opportunities with AI-powered guidance.",
    href: "/high-schoolers",
    icon: GraduationCap,
    gradient: "from-emerald-400 via-teal-500 to-cyan-600",
  },
  {
    title: "Researchers",
    description:
      "Accelerate your research, publication, and grant processes with intelligent AI tools.",
    href: "/researchers",
    icon: BookOpen,
    gradient: "from-purple-500 via-violet-600 to-indigo-700",
  },
  {
    title: "Tech Builders",
    description:
      "Build, develop, and design products faster with AI as your co-pilot in development.",
    href: "/tech-builders",
    icon: Code,
    gradient: "from-blue-500 via-sky-600 to-indigo-700",
  },
  {
    title: "Non Tech Workers",
    description:
      "Simplify workflows, enhance productivity, and leverage AI for everyday tasks.",
    href: "/non-tech-workers",
    icon: Heart,
    gradient: "from-rose-500 via-pink-600 to-red-700",
  },
  {
    title: "Entrepreneurs",
    description:
      "Launch ideas faster and smarter with AI-powered validation, prototyping, and scaling.",
    href: "/entrepreneurs",
    icon: Rocket,
    gradient: "from-orange-500 via-red-500 to-pink-600",
  },
];

export default function AISolutions() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-left md:text-center text-3xl font-bold tracking-tighter sm:text-4xl xl:text-5xl/none mb-2 md:mb-4">
            Who We{" "}
            <span className="text-pink-600 dark:text-pink-400 relative">
              Help
            </span>
          </h2>
          <p className="max-w-2xl text-left md:text-center text-muted-foreground text-base md:text-lg md:mb-8 mx-auto">
            Discover how our AI-powered platform transforms unique challenges
            into opportunities across different fields and career stages.
          </p>
        </div>

        {/* Triangular Layout */}
        <div className="flex flex-col items-center space-y-6">
          {/* First row (3 cards) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl">
            {categories.slice(0, 3).map((category) => {
              const Icon = category.icon;
              return (
                <Card
                  key={category.title}
                  className="group bg-white hover:shadow-lg transition-all duration-300 border border-gray-100 rounded-2xl hover:scale-[1.03] overflow-hidden h-full flex flex-col"
                >
                  <CardContent className="p-6 text-center relative z-10 flex flex-col flex-grow">
                    {/* Icon */}
                    <div
                      className={`w-14 h-14 bg-gradient-to-br ${category.gradient} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-md`}
                    >
                      <Icon className="w-7 h-7 text-white" />
                    </div>

                    {/* Title */}
                    <h3 className="text-lg font-semibold text-gray-900 mb-3 group-hover:text-pink-600 transition-colors">
                      {category.title}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-600 mb-4 text-sm leading-relaxed flex-grow">
                      {category.description}
                    </p>

                    {/* Button */}
                    <Link href={category.href} className="mt-auto">
                      <Button
                        className="w-full font-medium bg-gray-50 hover:bg-pink-600 hover:text-white text-gray-700 border border-gray-200 transition-all text-xs py-2"
                        variant="outline"
                        size="sm"
                      >
                        Explore
                        <ArrowRight className="ml-1 h-3 w-3 group-hover:translate-x-1 transition-transform duration-300" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Second row (2 cards, centered) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-xl">
            {categories.slice(3, 5).map((category) => {
              const Icon = category.icon;
              return (
                <Card
                  key={category.title}
                  className="group bg-white hover:shadow-lg transition-all duration-300 border border-gray-100 rounded-2xl hover:scale-[1.03] overflow-hidden h-full flex flex-col"
                >
                  <CardContent className="p-6 text-center relative z-10 flex flex-col flex-grow">
                    {/* Icon */}
                    <div
                      className={`w-14 h-14 bg-gradient-to-br ${category.gradient} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-md`}
                    >
                      <Icon className="w-7 h-7 text-white" />
                    </div>

                    {/* Title */}
                    <h3 className="text-lg font-semibold text-gray-900 mb-3 group-hover:text-pink-600 transition-colors">
                      {category.title}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-600 mb-4 text-sm leading-relaxed flex-grow">
                      {category.description}
                    </p>

                    {/* Button */}
                    <Link href={category.href} className="mt-auto">
                      <Button
                        className="w-full font-medium bg-gray-50 hover:bg-pink-600 hover:text-white text-gray-700 border border-gray-200 transition-all text-xs py-2"
                        variant="outline"
                        size="sm"
                      >
                        Explore
                        <ArrowRight className="ml-1 h-3 w-3 group-hover:translate-x-1 transition-transform duration-300" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
