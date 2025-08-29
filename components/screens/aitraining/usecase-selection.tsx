import { ArrowRight, BookOpen, Briefcase, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const useCases = [
  {
    id: "research",
    title: "Draft a Research Proposal",
    description:
      "Transform your research ideas into compelling proposals with AI-powered structure, methodology, and citation assistance.",
    category: "AI for Researchers",
    icon: BookOpen,
    gradient: "from-blue-500 to-cyan-500",
    bgColor: "bg-blue-50",
    iconColor: "text-blue-600",
  },
  {
    id: "business",
    title: "Build a Business Pitch Deck",
    description:
      "Create investor-ready presentations with data-driven insights, compelling narratives, and professional design templates.",
    category: "AI for Entrepreneurs",
    icon: Briefcase,
    gradient: "from-emerald-500 to-teal-500",
    bgColor: "bg-emerald-50",
    iconColor: "text-emerald-600",
  },
  {
    id: "productivity",
    title: "Automate Daily Workflows",
    description:
      "Streamline repetitive tasks, optimize schedules, and boost efficiency with intelligent automation tailored to your work style.",
    category: "AI for Productivity",
    icon: Zap,
    gradient: "from-pink-500 to-pink-500",
    bgColor: "bg-pink-50",
    iconColor: "text-pink-600",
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
              className="group relative overflow-hidden border border-gray-100 shadow-lg hover:shadow-2xl hover:border-gray-200 transition-all duration-500 hover:-translate-y-2"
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
                    >
                      View Use Case
                      <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover/btn:translate-x-1" />
                    </Button>
                    <Button
                      size="lg"
                      className={`${buttonColor} text-white  transition-all duration-300`}
                    >
                      Start Circle
                      <ArrowRight className="w-5 h-5 ml-2" />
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
        <Button
          variant="outline"
          size="lg"
          className="group bg-transparent px-8 py-3"
        >
          Browse All Use Cases
          <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
        </Button>
      </div>
    </section>
  );
}
