import { ArrowRight } from "lucide-react";

export default function BrowseCategories() {
  const aiCircles = [
    {
      title: "AI Foundations & Everyday Skills",
      description:
        "Learn the basics of AI, explore popular tools, and understand how AI is shaping the future — no technical background required.",
      expertise: "Absolute Beginner",
    },
    {
      title: "AI for Business & Productivity",
      description:
        "Discover how to apply AI to streamline operations, improve workflows, and boost productivity in any industry.",
      expertise: "Beginner / Intermediate",
    },
    {
      title: "AI Innovation & Entrepreneurship",
      description:
        "Learn how to turn AI ideas into products, explore emerging opportunities, and understand what it takes to build an AI-powered business.",
      expertise: "Intermediate / Advanced",
    },
    {
      title: "AI Talent & Career Growth",
      description:
        "Build in-demand AI skills, create a project portfolio, and prepare for AI-driven roles — whether you're an aspiring professional or seasoned expert.",
      expertise: "All Levels",
    },
    {
      title: "AI Leadership, Strategy & Investment",
      description:
        "Understand how to lead AI adoption, drive innovation, and make strategic decisions — whether you're shaping an organization or investing in AI solutions.",
      expertise: "Advanced / Expert",
    },
  ];

  return (
    <main className="bg-white my:16">
      <div className="container max-w-7xl mx-auto px-4 ">
        <section>
          <div className="text-center mb-12 max-w-4xl mx-auto">
            <h2 className="mb-4 text-4xl font-bold tracking-tight text-gray-900 md:text-5xl">
              Find <span className="text-pink-600"> AI Circles</span> {" "}
              by Category
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-gray-600">
              Join specialized communities tailored to your interests and
              expertise level
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {aiCircles.map((circle, index) => (
              <div
                key={index}
                className="bg-amber-600/15 rounded-xl p-6 transition-all duration-200 cursor-pointer flex flex-col h-full"
              >
                <h3 className="text-xl font-medium text-slate-700 mb-3">
                  {circle.title}
                </h3>
                <p className="text-slate-600 text-sm mb-4 flex-grow">
                  {circle.description}
                </p>
                <div className="flex items-center text-slate-700 font-medium mt-auto">
                  Explore Circles
                  <ArrowRight className="ml-1 h-4 w-4" />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
