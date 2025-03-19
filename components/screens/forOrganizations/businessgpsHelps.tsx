import React from "react";
import { Brain, BarChart3, GraduationCap } from "lucide-react";
const steps = [
  {
    icon: Brain,
    title: "AI Investment Strategy",
    description:
      "Align AI investments with your business goals and market opportunities",
  },
  {
    icon: GraduationCap,
    title: "Workforce Upskilling",
    description:
      "Future-proof your team with AI-focused training and development programs",
  },
  {
    icon: BarChart3,
    title: "Market Insights",
    description: "Data-driven market analysis and competitive intelligence",
  },
];
export default function BusinessGPSHelp() {
  return (
    <section className="container py-12 md:py-24 max-w-7xl mx-auto bg-pink-50 rounded-2xl">
      <div className="container mx-auto px-4 max-w-6xl">
        <h2 className="md:text-center text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none mb-4">
          How{" "}
          <span className="text-pink-600 dark:text-pink-400">BusinessGPS</span>{" "}
          Helps
        </h2>
        <p className="md:text-center text-muted-foreground md:text-xl mb-16 max-w-3xl mx-auto">
          Blending digital intelligence with human expertise to guide your
          career growth journey
        </p>
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 ">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.title}
                  className="flex flex-col text-center justify-center items-center "
                >
                  <div className="relative mb-4">
                    <div className="w-20 h-20 bg-pink-600 rounded-full flex items-center justify-center shadow-sm">
                      <Icon className="w-10 h-10 text-white" />
                    </div>
                  </div>
                  <div className="space-y-2  w-full max-w-xl">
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
      </div>
    </section>
  );
}
