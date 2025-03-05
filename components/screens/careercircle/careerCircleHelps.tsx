import React from "react";
import { Brain, Users, Focus } from "lucide-react";
const steps = [
  {
    icon: Users,
    title: "Expert-Led Groups",
    description:
      "Learn from industry professionals and connect with peers in your field",
  },
  {
    icon: Focus,
    title: "Focused Learning",
    description:
      "Structured programs designed to help you achieve your career goals",
  },
  {
    icon: Brain,
    title: "AI-Enhanced",
    description:
      "Digital career coach and AI tools to support your learning journey",
  },
];
export default function CareerCircleGPSHelp() {
  return (
    <section className="container py-12 md:py-24 max-w-6xl mx-auto">
      <h2 className="md:text-center text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none mb-4">
        How <span className="text-pink-600 dark:text-pink-400">Circle</span>{" "}
        Helps
      </h2>
      <p className="md:text-center text-muted-foreground md:text-xl mb-16 max-w-3xl mx-auto">
        Join expert-led learning groups where digital innovation meets human
        connection
      </p>
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.title}
                className="flex flex-col text-center justify-center items-center"
              >
                <div className="relative mb-4">
                  <div className="w-20 h-20 bg-amber-400 rounded-full flex items-center justify-center shadow-sm">
                    <Icon className="w-10 h-10 text-white" />
                  </div>
                </div>
                <div className="space-y-2 w-full max-w-xl">
                  <h3 className="text-xl font-semibold">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
