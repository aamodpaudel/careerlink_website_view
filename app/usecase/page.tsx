import CareerChargePromo from "@/components/screens/careerChargePromo";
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
  const tools = [
    {
      name: "Notion AI",
      category: "Productivity",
      categoryColor: "bg-blue-100 text-blue-800",
      description:
        "AI-powered workspace that helps you write, plan, and organize with intelligent assistance for notes, docs, and project management.",
      link: "https://notion.so",
    },
    {
      name: "Zapier",
      category: "Automation",
      categoryColor: "bg-green-100 text-green-800",
      description:
        "Connect your apps and automate workflows with AI-powered automation that saves time and reduces manual tasks.",
      link: "https://zapier.com",
    },
    {
      name: "Calendly",
      category: "Scheduling",
      categoryColor: "bg-purple-100 text-purple-800",
      description:
        "AI-enhanced scheduling tool that automatically finds the best meeting times and manages your calendar efficiently.",
      link: "https://calendly.com",
    },
    {
      name: "Grammarly",
      category: "Writing",
      categoryColor: "bg-orange-100 text-orange-800",
      description:
        "AI writing assistant that helps improve your writing with grammar checks, tone suggestions, and clarity improvements.",
      link: "https://grammarly.com",
    },
    {
      name: "Otter.ai",
      category: "Transcription",
      categoryColor: "bg-teal-100 text-teal-800",
      description:
        "AI-powered meeting transcription and note-taking that captures, transcribes, and summarizes your conversations.",
      link: "https://otter.ai",
    },
    {
      name: "Todoist",
      category: "Task Management",
      categoryColor: "bg-red-100 text-red-800",
      description:
        "Smart task management with AI-powered project templates, natural language processing, and intelligent scheduling.",
      link: "https://todoist.com",
    },
  ];
  const futureUseCases = [
    {
      name: "Accelerating Software Programming (Vibe Coding) with Generative AI",
      description:
        "AI-driven coding assistant that enhances developer productivity by suggesting code snippets, automating repetitive tasks, and providing real-time feedback.",
      category: "Science, Technology & Engineering",
      link: "https://gps.careerlink.ai/usecase/accelerating-software-development-with-generative-ai-76b5cf5849",
    },
    {
      name: "Animals/Pets Welfare & Sentiment Analysis using AI",
      description:
        "AI-powered analysis that understands and interprets animal behavior and sentiment.",
      category: "Health & Life Sciences",
      link: "https://gps.careerlink.ai/usecase/understanding-pet-sentiments-instincts-and-emotional-states-in-real-time-just-from-look-115daaa67d",
    },
    {
      name: "AI Chatbots for Effective Communication & Creativity",
      description:
        "AI chatbots that facilitate communication, enhance creativity, and provide personalized experiences.",
      category: "Arts, Media & Communication",
      link: "https://gps.careerlink.ai/usecase/ai-for-effective-communication-creativity-fa313e5a52",
    },
    {
      name: "Handling Outreach with AI: Customers & Partners",
      description:
        "AI-driven solutions for managing outreach efforts, improving engagement, and nurturing relationships with customers and partners.",
      category: "Arts, Media & Communication",
      link: "https://gps.careerlink.ai/usecase/handling-outreach-with-ai-customers-partners-35a0f86790",
    },
    {
      name: "Customer Support via AI: Automating Tickets & CSR Experience",
      description:
        "AI solutions for automating customer support tickets and enhancing the customer service representative experience.",
      category: "Law, Government & Public Service",
      link: "https://gps.careerlink.ai/usecase/personalized-customer-support-using-ai-ee73c8c942",
    },
    {
      name: "AI powered Environment, Soil & Agriculture Sustainability",
      description:
        "AI solutions for promoting environmental sustainability, optimizing soil health, and advancing agricultural practices.",
      category: "Environment, Agriculture & Sustainability",
      link: "https://gps.careerlink.ai/usecase/ai-based-soil-sample-analysis-tool-1380988774",
    },
  ];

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
            <Button
              asChild
              size="lg"
              className="bg-pink-600 hover:bg-pink-700 text-white px-8 py-6 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200 w-full md:w-auto"
            >
              <Link href={COMMUNITY_URL + "/circles"}>
                Find a Circle
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-2 border-pink-600 text-pink-600 hover:text-pink-600 px-8 py-6 text-lg font-semibold transition-all duration-200 hover:bg-pink-50 bg-transparent w-full md:w-auto"
            >
              <Link href={COMMUNITY_URL + "/usecases"}>
                View Use Cases
                <Eye className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>

      <div className="relative z-10 py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
              Featured <span className="text-pink-600">Use Cases</span>
            </h1>
            <p className="text-xl text-slate-600 max-w-md mx-auto my-2">
              Explore upcoming AI applications that will transform how we work.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {futureUseCases.map((useCase, index) => (
              <Card
                key={index}
                className="hover:shadow-lg transition-shadow duration-200 flex flex-col h-full"
              >
                <CardHeader className="flex-grow">
                  <CardTitle className="text-xl font-semibold text-gray-900 break-words">
                    {useCase.name}
                  </CardTitle>
                  <CardDescription className="text-gray-600 leading-relaxed mt-2 break-words">
                    {useCase.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="mt-auto flex flex-col gap-3">
                  {/* Category badge moved here */}
                  <span className="self-start text-xs font-medium px-2 py-1 bg-pink-100 text-pink-600 rounded-full whitespace-nowrap">
                    {useCase.category}
                  </span>

                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className="hover:text-pink-600 w-full border-pink-600 text-pink-600 hover:bg-pink-50 bg-transparent"
                  >
                    <Link href={useCase.link}>
                      View Details
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
      <CareerChargePromo />
    </div>
  );
}
