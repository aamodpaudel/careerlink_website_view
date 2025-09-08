import { Card, CardContent } from "@/components/ui/card";
import { COMMUNITY_URL } from "@/consts";
import Link from "next/link";

type CardItem = {
  title: string;
  highlight: string;
  description: string;
  link: string;
};

const cardItems: CardItem[] = [
  {
    title: "Try",
    highlight: "CareerGPS",
    description:
      "Assessments and tailored reports to guide your ideal career path.",
    link: COMMUNITY_URL + "/careergps",
  },
  {
    title: "Explore",
    highlight: "Use Cases",
    description:
      "Explore and solve real-world problems through AI applications.",
    link: COMMUNITY_URL + "/usecases",
  },
  {
    title: "Find a",
    highlight: "Training Circle",
    description:
      "Join a small learning cohort guided by experts to solve real use cases.",
    link: "/aitraining",
  },
  {
    title: "Browse",
    highlight: "Resources/Tools",
    description:
      "Enhance your tasks progress with curated prompt books & AI tools.",
    link: COMMUNITY_URL + "/resourcehub",
  },
];

export default function GetStarted() {
  return (
    <main className="py-16 px-4 bg-gray-50 rounded-2xl">
      <div className="max-w-7xl mx-auto">
        <section className="text-center mb-16">
          <h2 className="text-left md:text-center text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none mb-2 md:mb-6">
            Get{" "}
            <span className="text-pink-600 dark:text-pink-400 relative">
              Started
            </span>{" "}
            Today
          </h2>
          <p className="max-w-2xl text-left md:text-center text-muted-foreground text-lg md:text-xl md:mb-16 mx-auto">
            AI proficiency is now a critical necessity for every industry
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-10 md:pt-0">
            {cardItems.map((item, index) => (
              <Card
                key={index}
                className="bg-white shadow-sm hover:shadow-md transition-shadow"
              >
                <Link href={item.link}>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mb-3">
                      {item.title}{" "}
                      <span className="text-pink-600">{item.highlight}</span>
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </CardContent>
                </Link>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
