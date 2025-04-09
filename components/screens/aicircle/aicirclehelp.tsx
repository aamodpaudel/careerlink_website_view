import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Users, Target, Clock } from "lucide-react";

const features = [
  {
    icon: Users,
    title: "Small, Purposeful Cohorts",
    description:
      "Limited to 10 members, each bringing diverse but complementary skills.",
  },
  {
    icon: Target,
    title: "Real-World Focus",
    description:
      "Every circle tackles a specific use case or problem worth solving using both concepts and hands on work",
  },
  {
    icon: Clock,
    title: "Time-Bound & Outcome-Driven ",
    description:
      "Structured but like a flexible sprint (e.g. 4–8 weeks, ~2 hours/week), with clear goals",
  },
];
export default function AICircleHelp() {
  return (
    <section
      className="container py-12 md:py-24 max-w-7xl mx-auto bg bg-pink-50 rounded-2xl"
      id="ai-section"
    >
      <div className="container px-4 ">
        <h2 className="md:text-center text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none mb-4 max-w-5xl mx-auto">
          AI Circles – Learn by{" "}
          <span className="text-pink-600 dark:text-pink-400">
            Solving Real Problems
          </span>{" "}
          Together
        </h2>
        <p className="md:text-center text-muted-foreground md:text-xl mb-16  mx-auto">
          What Makes AI Circles Unique?
        </p>
        <div className="mb-1">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <Card key={index} className="bg-white border-0 shadow-sm">
                <CardContent className="px-6 flex flex-col items-start space-y-4">
                  <div className="p-2 rounded-full bg-pink-100">
                    <feature.icon className="h-6 w-6 text-pink-600" />
                  </div>
                  <h3 className="text-xl font-bold">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
