import type React from "react";
import { Users, Brain, BarChart3, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <Card className="flex flex-col h-full mt-6 shadow-muted">
      <CardContent className="flex-grow flex flex-col px-6 space-y-6">
        <div className="h-12 w-12 rounded-full bg-amber-100 p-3 text-amber-600">
          {icon}
        </div>
        <div className="space-y-2">
          <h3 className="text-xl font-semibold">{title}</h3>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
        <Link href="/get-started">
          <Button
            size="lg"
            className="bg-emerald-600 hover:bg-emerald-700 text-white text-md hover:cursor-pointer w-full md:w-auto "
          >
            Try BusinessGPS
            <ArrowRight className="ml-2" />
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}

export default function ExpertiseSection() {
  const features = [
    {
      icon: <Brain className="h-6 w-6" />,
      title: "AI Strategy & Implementation",
      description:
        "Expert guidance on AI adoption, from strategy development to successful implementation",
    },
    {
      icon: <BarChart3 className="h-6 w-6" />,
      title: "AI-Powered Market Insights",
      description:
        "Expert guidance on AI adoption, from strategy development to successful implementation",
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Workforce Upskilling",
      description:
        "Expert guidance on AI adoption, from strategy development to successful implementation",
    },
  ];

  return (
    <section className="container py-12 md:py-24 max-w-6xl mx-auto">
      <h2 className="md:text-center text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none mb-4">
        Our{" "}
        <span className="text-pink-600 dark:text-pink-400">AI Expertise</span>
      </h2>
      <p className="md:text-center text-muted-foreground md:text-xl mb-16 max-w-2xl mx-auto">
        We have deep experience in creating AI strategy and implementation to
        transform business.
      </p>
      <div className="grid gap-9 md:grid-cols-3">
        {features.map((feature, index) => (
          <FeatureCard key={index} {...feature} />
        ))}
      </div>
    </section>
  );
}
