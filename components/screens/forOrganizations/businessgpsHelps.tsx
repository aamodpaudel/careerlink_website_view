import React from "react";
import { BarChart2, Lightbulb, User } from "lucide-react";
import CardWithIcon from "@/components/card-with-icon";

const features = [
  {
    icon: User,
    title: "Workforce Upskilling",
    description:
      "Equip your teams with essential AI skills to meet future demands and drive innovation.",
  },
  {
    icon: Lightbulb,
    title: "AI Solution Dev & Deployment",
    description:
      "Design & deploy scalable AI solutions in production. Measure adoption & ROI, stay ahead with Agentic AI architecture.",
  },
  {
    icon: BarChart2,
    title: "AI Strategy & Investment",
    description:
      "Identify capability gaps, uncover high-impact opportunities, and prioritize investments that deliver results in rapid pace.",
  },
];
export default function BusinessGPSHelp() {
  return (
    <section
      className="container py-12 md:py-24 max-w-8xl mx-auto bg bg-pink-50 rounded-2xl"
      id="ai-section"
    >
      <div className="container mx-auto px-6 max-w-7xl">
        <h2 className="text-left md:text-center text-3xl font-bold tracking-tighter sm:text-4xl xl:text-5xl/none mb-2 md:mb-6 max-w-5xl mx-auto">
          Our <span className="text-pink-600 dark:text-pink-400">Strategic</span> Areas Focus
        </h2>
        <p className="max-w-4xl text-left md:text-center text-muted-foreground text-lg md:text-xl md:mb-16 mx-auto">
          We support organizations, not just to
          survive AI disruption, but lead through it
        </p>
        <div className="mb-1">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-8xl mx-auto">
            <CardWithIcon items={features} />
          </div>
        </div>
      </div>
    </section>
  );
}
