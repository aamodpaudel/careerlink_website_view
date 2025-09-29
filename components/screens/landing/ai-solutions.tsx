import {
  GraduationCap,
  BookOpen,
  Briefcase,
  Lightbulb,
  Users,
  Code,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const personas = [
  {
    id: 1,
    title: "High School Students",
    icon: GraduationCap,
    description:
      "Navigate college applications, career planning, and future opportunities with AI-powered guidance.",
    color: "bg-pink-50 border-pink-200",
    iconColor: "text-pink-600",
    badgeColor: "bg-pink-100 text-pink-800",
    href: "/high-schoolers",
  },
  {
    id: 2,
    title: "Academia - Researchers/Educators",
    icon: BookOpen,
    description:
      "Accelerate your research, publication, and grant processes with intelligent AI tools.",
    color: "bg-pink-50 border-pink-200",
    iconColor: "text-pink-600",
    badgeColor: "bg-pink-100 text-pink-800",
    href: "/researchers",
  },
  {
    id: 3,
    title: "Tech Builders",
    icon: Code,
    description:
      "Build, develop, and design products faster with AI as your co-pilot in development.",
    color: "bg-pink-50 border-pink-200",
    iconColor: "text-pink-600",
    badgeColor: "bg-pink-100 text-pink-800",
    href: "/tech-builders",
  },
  {
    id: 6,
    title: "Organizational Leader",
    icon: Users,
    description:
      "Drive strategic decisions and optimize organizational growth with AI-powered insights.",
    color: "bg-pink-50 border-pink-200",
    iconColor: "text-pink-600",
    badgeColor: "bg-pink-100 text-pink-800",
    href: "/organizations",
  },
  {
    id: 4,
    title: "Non-Tech Professionals",
    icon: Briefcase,
    description:
      "Simplify workflows, enhance productivity, and leverage AI for everyday tasks.",
    color: "bg-pink-50 border-pink-200",
    iconColor: "text-pink-600",
    badgeColor: "bg-pink-100 text-pink-800",
    href: "/business-professionals",
  },
  {
    id: 5,
    title: "Entrepreneurs",
    icon: Lightbulb,
    description:
      "Launch ideas faster and smarter with AI-powered validation, prototyping, and scaling.",
    color: "bg-pink-50 border-pink-200",
    iconColor: "text-pink-600",
    badgeColor: "bg-pink-100 text-pink-800",
    href: "/entrepreneurs",
  },
];

export default function PersonaSection() {
  return (
  <section className="w-full py-8 lg:py-6">
      <div className="container px-4 md:px-6 mx-auto">
  <div className="text-center mb-6">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl xl:text-5xl/none md:p-2">
            Who we <span className="text-pink-600">Help</span>
          </h2>
          <p className="text-gray-600 md:text-lg py-1 md:mb-6 max-w-2xl mx-auto text-base">
            From students to leaders, our AI platform is tailored to your field and career stage.
          </p>
        </div>

          <div className="max-w-6xl mx-auto">
          <div className="grid gap-6 md:grid-cols-3 mb-6 items-stretch">
            {personas.slice(0, 3).map((persona) => {
              const IconComponent = persona.icon;
              return (
                <div
                  key={persona.id}
                  className={`${persona.color} h-full flex flex-col transition-shadow duration-300 rounded-lg border`}
                >
                  <div className="text-center p-6 flex-grow flex flex-col">
                    <div className="mx-auto mb-4 p-3 rounded-full bg-white shadow-sm w-fit">
                      <IconComponent
                        className={`h-8 w-8 ${persona.iconColor}`}
                      />
                    </div>
                    {/* <div
                      className={`${persona.badgeColor} mb-2 w-fit mx-auto px-3 py-1 rounded-full text-sm font-medium`}
                    >
                      Persona {persona.id}
                    </div> */}
                    <h3 className="text-xl font-bold mb-2">{persona.title}</h3>
                    <p className="text-sm text-gray-600 flex-grow mb-4">
                      {persona.description}
                    </p>
                    <Link href={persona.href} className="mx-auto mt-auto">
                      <Button className="w-full md:w-auto bg-white text-gray-900 border border-gray-200 hover:bg-gray-50 font-medium">
                        Explore →
                      </Button>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid gap-6 md:grid-cols-3 max-w-6xl mx-auto items-stretch">
            {personas.slice(3, 6).map((persona) => {
              const IconComponent = persona.icon;
              return (
                <div
                  key={persona.id}
                  className={`${persona.color} h-full flex flex-col transition-shadow duration-300 rounded-lg border`}
                >
                  <div className="text-center p-6 flex-grow flex flex-col">
                    <div className="mx-auto mb-4 p-3 rounded-full bg-white shadow-sm w-fit">
                      <IconComponent
                        className={`h-8 w-8 ${persona.iconColor}`}
                      />
                    </div>
                    {/* <div
                      className={`${persona.badgeColor} mb-2 w-fit mx-auto px-3 py-1 rounded-full text-sm font-medium`}
                    >
                      Persona {persona.id}
                    </div> */}
                    <h3 className="text-xl font-bold mb-2">{persona.title}</h3>
                    <p className="text-sm text-gray-600 flex-grow mb-4">
                      {persona.description}
                    </p>
                    <Button asChild className=" bg-white text-gray-900 border border-gray-200 hover:bg-gray-50 font-medium">
                      <Link href={persona.href} className="mx-auto mt-auto ">
                        Explore →
                      </Link>
                    </Button>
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
