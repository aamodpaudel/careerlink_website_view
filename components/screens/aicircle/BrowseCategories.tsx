import TopicCard from "@/components/topic-card";
import { COMMUNITY_URL } from "@/consts";
import { Book, Briefcase, Lightbulb, Star, TrendingUp } from "lucide-react";

export default function Home() {
  const aiCircles = [
    {
      icon: <Book className="h-5 w-5 text-amber-600" />,
      title: "AI Foundations & Everyday Skills",
      description:
        "Learn the basics of AI, explore popular tools, and understand how AI is shaping the future — no technical background required.",
      expertise: "Absolute Beginner",
      topic_link: COMMUNITY_URL + "/circles",
    },
    {
      icon: <Briefcase className="h-5 w-5 text-amber-600" />,
      title: "AI for Business & Productivity",
      description:
        "Discover how to apply AI to streamline operations, improve workflows, and boost productivity in any industry.",
      expertise: "Beginner / Intermediate",
      topic_link: COMMUNITY_URL + "/circles",
    },
    {
      icon: <Lightbulb className="h-5 w-5 text-amber-600" />,
      title: "AI Innovation & Entrepreneurship",
      description:
        "Learn how to turn AI ideas into products, explore emerging opportunities, and understand what it takes to build an AI-powered business.",
      expertise: "Intermediate / Advanced",
      topic_link: COMMUNITY_URL + "/circles",
    },
    {
      icon: <Star className="h-5 w-5 text-amber-600" />,
      title: "AI Talent & Career Growth",
      description:
        "Build in-demand AI skills, create a project portfolio, and prepare for AI-driven roles — whether you're an aspiring professional or seasoned expert.",
      expertise: "All Levels",
      topic_link: COMMUNITY_URL + "/circles",
    },
    {
      icon: <TrendingUp className="h-5 w-5 text-amber-600" />,
      title: "AI Leadership, Strategy & Investment",
      description:
        "Understand how to lead AI adoption, drive innovation, and make strategic decisions — whether you're shaping an organization or investing in AI solutions.",
      expertise: "Advanced / Expert",
      topic_link: COMMUNITY_URL + "/circles",
    },
  ];

  return (
    <main className="container mx-auto max-w-7xl px-4 py-12">
      <section className="mb-16">
        <div className="text-center mb-12">
          <h2 className="mb-4 text-4xl font-bold tracking-tight text-gray-900 md:text-5xl">
            Find <span className="text-pink-600"> AI Circles</span> by Category
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-600">
            Join specialized communities tailored to your interests and
            expertise level
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {aiCircles.map((circle, index) => (
            <TopicCard key={index} {...circle} />
          ))}
        </div>
      </section>
    </main>
  );
}
