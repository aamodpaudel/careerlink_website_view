import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { COMMUNITY_URL } from "@/consts";

const useCases = [
  {
    id: "productivity",
    title: "Accelerating Software Programming/Coding with Generative AI",
    description:
      "Enhance your coding skills and productivity with AI-driven code suggestions, debugging assistance, and automated testing.",
    category: "Science, Technology & Engineering",
    circleURL:
      "https://gps.careerlink.ai/circle/building-full-stack-web-applications-with-windsurf-ide-python-and-reactjs-5051450559",
    useCaseURL:
      "https://gps.careerlink.ai/usecase/accelerating-software-development-with-generative-ai-76b5cf5849",
  },
  {
    id: "research",
    title: "AI Prompting Essentials - Communicating Effectively with AI",
    description:
      "Master the art of prompting AI for better responses, including techniques for clarity, context, and specificity.",
    category: "Education & Training",
    circleURL:
      "https://gps.careerlink.ai/circle/prompt-engineering-everyday-ai-skills-for-the-modern-workplace-1d3a0f5092",
    useCaseURL:
      "https://gps.careerlink.ai/usecase/prompting-for-productivity-communicating-effectively-with-ai-096468c725",
  },
  {
    id: "business",
    title: "Agentic AI automation - Streamlining Workflows with AI Agents",
    description:
      "Harness the power of AI agents to automate tasks, streamline workflows, and enhance productivity across your organization.",
    category: "Business, Finance & Management",
    circleURL:
      "https://gps.careerlink.ai/circle/mastering-python-for-intelligent-automation-acdb65cf45",
    useCaseURL:
      "https://gps.careerlink.ai/usecase/leveraging-collaboration-focused-ai-agents-for-real-world-challenges-0ba430311c",
  },
];

export function UseCasesSection() {
  return (
    <section className="w-full max-w-7xl mx-auto px-4 mb-16">
      {/* Header */}
      <div className="text-center mb-8 max-w-2xl mx-auto">
        <h2 className="md:text-center text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none mb-4 ">
          Each Circle Starts with a{" "}
          <span className="text-pink-600 dark:text-pink-400">
            Real Use Case
          </span>
        </h2>
        <p className="md:text-center text-muted-foreground md:text-xl mb-16 max-w-2xl mx-auto">
          Jump into AI-powered workflows designed by experts for real-world
          challenges
        </p>
      </div>

      {/* Use Cases Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        {useCases.map((useCase, index) => {
          return (
            <Card
              key={useCase.id}
              className="group relative overflow-hidden border border-gray-200 shadow-sm hover:shadow-md hover:border-pink-200 transition-all duration-300 flex flex-col h-full"
            >
              <CardContent className="p-6 flex flex-col h-full">
                {/* Content */}
                <div className="flex-1 space-y-4">
                  <h3 className="text-xl font-bold text-gray-900 text-balance leading-tight">
                    {useCase.title}
                  </h3>
                  <p className="text-gray-600 text-pretty leading-relaxed">
                    {useCase.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-gray-100">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                      Professional Field
                    </span>
                    <div className="h-px bg-gradient-to-r from-pink-200 to-transparent flex-1 ml-3"></div>
                  </div>
                  <div className="text-sm font-medium text-pink-600 mb-4">
                    {useCase.category}
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <Button
                    variant="outline"
                    size="lg"
                    className="group/btn hover:bg-gray-50 bg-transparent border-gray-200 text-gray-700 hover:text-gray-900"
                    asChild
                  >
                    <Link href={useCase.useCaseURL}>
                      View Use Case
                      <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover/btn:translate-x-1" />
                    </Link>
                  </Button>

                  <Button
                    size="lg"
                    className="bg-pink-600 hover:bg-pink-700 text-white transition-all duration-300"
                    asChild
                  >
                    <Link href={useCase.circleURL}>
                      View Circles
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Footer CTA */}
      <div className="text-center">
        <p className="text-gray-600 mb-4 text-lg">
          Ready to explore more possibilities? Discover our complete usecase
          collection.
        </p>
        <Link href={COMMUNITY_URL + "/usecases"}>
          <Button
            variant="outline"
            size="lg"
            className="group bg-transparent px-8 py-3 border-gray-200 text-gray-700 hover:bg-gray-50 hover:text-gray-900"
          >
            Browse All Use Cases
            <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
          </Button>
        </Link>
      </div>
    </section>
  );
}
