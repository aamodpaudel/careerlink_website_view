import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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
  Eye,
} from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  const futureUseCases = [
    {
      name: "Smart Email Assistant",
      description:
        "Automatically draft, prioritize, and respond to emails based on context and urgency.",
      category: "Productivity",
    },
    {
      name: "Code Review Automation",
      description:
        "AI-powered code analysis that identifies bugs, suggests improvements, and ensures best practices.",
      category: "Development",
    },
    {
      name: "Customer Support Chatbot",
      description:
        "Intelligent chatbot that handles customer inquiries with natural language understanding.",
      category: "Customer Service",
    },
    {
      name: "Content Strategy Optimizer",
      description:
        "Analyze market trends and audience data to create optimized content strategies.",
      category: "Marketing",
    },
    {
      name: "Financial Risk Analyzer",
      description:
        "Predict and assess financial risks using machine learning algorithms and market data.",
      category: "Finance",
    },
    {
      name: "Personalized Learning Path",
      description:
        "Create customized learning experiences based on individual progress and learning style.",
      category: "Education",
    },
  ];

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Decorative Icons */}
      <div className="absolute inset-0 pointer-events-none">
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
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            <span className="text-balance">
              AI <span className="text-pink-600">Usecase</span> Library
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
            Discover practical ways AI can solve problems in your work and
            career
          </p>

          {/* Decorative line */}
          <div className="w-16 h-1 bg-pink-600 mx-auto mb-12 rounded-full"></div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href={COMMUNITY_URL + "/circles"}>
              <Button
                size="lg"
                className="bg-pink-600 hover:bg-pink-700 text-white px-8 py-6 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200"
              >
                Find a Circle
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/use-cases">
              <Button
                variant="outline"
                size="lg"
                className="border-2 border-pink-600 text-pink-600 hover:text-pink-600 px-8 py-6 text-lg font-semibold transition-all duration-200 hover:bg-pink-50 bg-transparent"
              >
                View Use Cases
                <Eye className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="relative z-10 py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Future Use Cases
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Explore upcoming AI applications that will transform how we work
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {futureUseCases.map((useCase, index) => (
              <Card
                key={index}
                className="hover:shadow-lg transition-shadow duration-200 flex flex-col h-full"
              >
                <CardHeader className="flex-grow">
                  <div className="flex justify-between items-start mb-2">
                    <CardTitle className="text-xl font-semibold text-gray-900 text-balance">
                      {useCase.name}
                    </CardTitle>
                    <span className="text-xs font-medium px-2 py-1 bg-pink-100 text-pink-600 rounded-full whitespace-nowrap ml-2">
                      {useCase.category}
                    </span>
                  </div>
                  <CardDescription className="text-gray-600 leading-relaxed text-pretty">
                    {useCase.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0 mt-auto">
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full border-pink-600 text-pink-600 hover:bg-pink-50 bg-transparent"
                  >
                    View Details
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
