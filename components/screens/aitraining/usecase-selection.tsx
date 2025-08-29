import { ArrowRight, BookOpen, Briefcase, Zap } from "lucide-react";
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
    icon: Zap,
    gradient: "from-pink-500 to-pink-500",
    bgColor: "bg-pink-50",
    iconColor: "text-pink-600",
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
    icon: BookOpen,
    gradient: "from-blue-500 to-cyan-500",
    bgColor: "bg-blue-50",
    iconColor: "text-blue-600",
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
    icon: Briefcase,
    gradient: "from-emerald-500 to-teal-500",
    bgColor: "bg-emerald-50",
    iconColor: "text-emerald-600",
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
        {useCases.map((useCase) => {
          const IconComponent = useCase.icon;
          const buttonColor =
            useCase.id === "research"
              ? "bg-blue-600 hover:bg-blue-700"
              : useCase.id === "business"
              ? "bg-emerald-600 hover:bg-emerald-700"
              : "bg-pink-600 hover:bg-pink-700";

          return (
            <Card
              key={useCase.id}
              className="group relative overflow-hidden border border-gray-100 shadow-lg hover:shadow-2xl hover:border-gray-200 transition-all duration-500"
            >
              <CardContent className="p-0">
                {/* Icon Header */}
                <div className={`${useCase.bgColor} p-6 relative`}>
                  <div className="flex items-center justify-between">
                    <div
                      className={`p-3 rounded-2xl bg-white shadow-lg ${useCase.iconColor}`}
                    >
                      <IconComponent className="w-7 h-7" />
                    </div>
                    <div className="text-sm font-semibold text-gray-700 bg-white/90 px-3 py-1.5 rounded-full shadow-sm">
                      {useCase.category}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-3 text-balance">
                    {useCase.title}
                  </h3>
                  <p className="text-gray-600 mb-6 text-pretty leading-relaxed">
                    {useCase.description}
                  </p>

                  {/* Action Buttons */}
                  <div className="flex flex-col gap-3">
                    <Button
                      variant="outline"
                      size="lg"
                      className="group/btn hover:bg-gray-50 bg-transparent"
                      asChild
                    >
                      <Link href={useCase.useCaseURL}>
                        View Use Case
                        <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover/btn:translate-x-1" />
                      </Link>
                    </Button>

                    <Button
                      size="lg"
                      className={`${buttonColor} text-white  transition-all duration-300`}
                      asChild
                    >
                      <Link href={useCase.circleURL}>
                        Join Circle
                        <ArrowRight className="w-5 h-5 ml-2" />
                      </Link>
                    </Button>
                  </div>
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
            className="group bg-transparent px-8 py-3"
          >
            Browse All Use Cases
            <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
          </Button>
        </Link>
      </div>
    </section>
  );
}
