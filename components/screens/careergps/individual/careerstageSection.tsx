import type React from "react";
import { GraduationCap, Users, Network, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { CAREER_GPS_URL } from "@/consts";

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  features: string[];
}

function FeatureCard({ icon, title, description, features }: FeatureCardProps) {
  return (
    <Card className="flex flex-col h-full mt-6 shadow-muted">
      <CardContent className="flex-grow flex flex-col px-6 space-y-4">
        <div className="h-12 w-12 rounded-full bg-amber-100 p-3 text-amber-600">
          {icon}
        </div>
        <div className="space-y-2">
          <h3 className="text-xl font-semibold">{title}</h3>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
        <ul className="space-y-2 flex-grow">
          {features.map((feature, index) => (
            <li key={index} className="text-sm text-muted-foreground">
              • {feature}
            </li>
          ))}
        </ul>
        <Link href={CAREER_GPS_URL}>
          <Button
            size="lg"
            className="bg-emerald-600 hover:bg-emerald-700 text-white text-md hover:cursor-pointer w-full md:w-auto "
          >
            Try CareerGPS
            <ArrowRight className="ml-2" />
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}

export default function CareerStageSection() {
  const features = [
    {
      icon: <GraduationCap className="h-6 w-6" />,
      title: "High School & College Students",
      description: "Plan your academic and career path early",
      features: [
        "Course selection guidance",
        "Career exploration tools",
        "College planning assistance",
      ],
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Early-Mid Career Professionals",
      description: "Build your foundation for success",
      features: [
        "Skill gap analysis",
        "Job market insights",
        "Career progression planning",
      ],
    },
    {
      icon: <Network className="h-6 w-6" />,
      title: "Advanced Professionals",
      description: "Stay ahead in leadership",
      features: [
        "Executive coaching",
        "Industry trend analysis",
        "Leadership development",
      ],
    },
  ];

  return (
    <section className="container py-12 md:py-24 max-w-6xl mx-auto">
      <h2 className="md:text-center text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none mb-4">
        For Every{" "}
        <span className="text-pink-600 dark:text-pink-400">Career Stage</span>
      </h2>
      <p className="md:text-center text-muted-foreground md:text-xl mb-16 max-w-3xl mx-auto">
        Tailored guidance for wherever you are in your career journey
      </p>
      <div className="grid gap-9 md:grid-cols-3">
        {features.map((feature, index) => (
          <FeatureCard key={index} {...feature} />
        ))}
      </div>
    </section>
  );
}
