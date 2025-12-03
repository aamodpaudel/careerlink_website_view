import React from "react";
import { BarChart2, Lightbulb, User, Mail, ArrowRight } from "lucide-react";
import CardWithIcon from "@/components/card-with-icon";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";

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

        {/* Contact Section */}
        <div className="mt-16 max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <h3 className="text-3xl md:text-4xl font-bold tracking-tight">
              Ready to Transform Your <span className="text-pink-600">Organization?</span>
            </h3>
            <p className="mt-4 text-lg text-muted-foreground">
              Let&apos;s discuss how AI can drive your business forward
            </p>
          </div>

          <Card className="shadow-lg border-muted/40">
            <CardContent className="p-8">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href="mailto:contact@careerlink.ai"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-muted hover:bg-muted/80 text-foreground font-medium rounded-lg transition-all duration-200 border border-border"
                >
                  <Mail className="w-5 h-5" />
                  contact@careerlink.ai
                </a>
                <Link
                  href="/about#contact"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-pink-600 hover:bg-pink-700 text-white font-medium rounded-lg transition-all duration-200"
                >
                  Contact Us
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
