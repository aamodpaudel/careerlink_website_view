import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Brain,
  BarChart2,
  Briefcase,
  Lightbulb,
} from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "Career Development",
    description:
      "Help employees navigate their career paths with CareerGPS and CareerCircle",
  },
  {
    icon: BarChart2,
    title: "AI Skills Training",
    description: "Train your workforce on essential AI skills for the future",
  },
  {
    icon: Briefcase,
    title: "Talent Recruitment",
    description: "Find and attract top talent with AI-powered matching",
  },
  {
    icon: Lightbulb,
    title: "AI Strategy",
    description: "Develop an AI investment strategy for business growth",
  },
];
export default function BusinessGPSHelp() {
  return (
    <section
      className="container py-12 md:py-24 max-w-7xl mx-auto bg bg-pink-50 rounded-2xl"
      id="ai-section"
    >
      <div className="container mx-auto px-4 max-w-5xl">
        <h2 className="md:text-center text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none mb-4">
          How {" "}
          <span className="text-pink-600 dark:text-pink-400">We</span> help
          organizations
        </h2>
        <p className="md:text-center text-muted-foreground md:text-xl mb-16  mx-auto">
          Blending digital intelligence with human expertise to guide your
          career growth journey
        </p>
        <div className="mb-1">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2 max-w-4xl mx-auto">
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
