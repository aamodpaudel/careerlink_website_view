import React from "react";
import { BookOpen, UserCheck, Users2, Wrench } from "lucide-react";

const steps = [
  {
    icon: BookOpen,
    title: "Start With a Use Case",
    description: "Pick a real problem you want to solve",
  },
  {
    icon: Users2,
    title: "Choose Recommended Circles",
    description: "Join a small cohort with a certified Circle Leader.",
  },
  {
    icon: Wrench,
    title: "Learn and Build",
    description: "Apply AI tools to ship outcomes, not just theory.",
  },
  {
    icon: UserCheck,
    title: "Become a Circle Leader",
    description: "Get Certified and lead the future cohorts.",
  },
];

export default function AICircleWork() {
  return (
    <section className="container py-12 md:py-24 max-w-7xl mx-auto">
      <h2 className="md:text-center text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl mb-4">
        How <span className="text-pink-600 dark:text-pink-400">AI Circle</span>{" "}
        Works
      </h2>
      <p className="md:text-center text-muted-foreground md:text-xl mb-16 max-w-3xl mx-auto">
        Blending digital intelligence with human expertise to guide your career
        growth journey
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {steps.map((step) => {
          const Icon = step.icon;
          return (
            <div
              key={step.title}
              className="flex flex-col text-center justify-start items-center h-full"
            >
              <div className="relative mb-4">
                <div className="w-20 h-20 bg-amber-400 rounded-full flex items-center justify-center shadow-sm">
                  <Icon className="w-10 h-10 text-white" />
                </div>
              </div>
              <div className="space-y-2 w-full max-w-xs">
                <h3 className="text-xl font-semibold">{step.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
