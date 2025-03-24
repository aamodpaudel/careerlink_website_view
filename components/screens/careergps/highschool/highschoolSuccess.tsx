import { Check, Phone, BookOpen, Settings } from "lucide-react";

export default function HighSchoolFeatureSection() {
  const featuresData = [
    {
      id: 1,
      title: "Career Exploration",
      description:
        "Discover career paths that match your interests, strengths, and values through interactive assessments and real-world insights.",
      iconBgColor: "bg-pink-100",
      iconColor: "text-pink-600",
      icon: <Phone className="text-pink-600" />,
      features: [
        "Personalized career recommendations",
        "Industry expert interviews",
        "Day-in-the-life simulations",
      ],
    },
    {
      id: 2,
      title: "College Planning",
      description:
        "Navigate the college application process with confidence using our comprehensive planning tools and resources.",
      iconBgColor: "bg-pink-100",
      iconColor: "text-pink-600",
      icon: <BookOpen className="text-pink-600" />,
      features: [
        "College match finder",
        "Application timeline builder",
        "Scholarship opportunity alerts",
      ],
    },
    {
      id: 3,
      title: "Skill Development",
      description:
        "Build essential skills for future success through guided learning paths and practical exercises.",
      iconBgColor: "bg-pink-100",
      iconColor: "text-pink-600",
      icon: <Settings className="text-pink-600" />,
      features: [
        "Personalized skill roadmaps",
        "Interactive learning modules",
        "Progress tracking dashboard",
      ],
    },
  ];

  return (
    <section className="px-6 py-16 md:py-24 bg-pink-50 rounded-2xl max-w-7xl mx-auto">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none mb-4 max-w-4xl mx-auto">
            Your Complete High School{" "}
            <span className="text-pink-600 dark:text-pink-400">Success </span>
            Platform
          </h2>
          <p className="text-muted-foreground md:text-xl max-w-3xl mx-auto">
            CareerGPS helps you navigate the critical high school years with
            personalized guidance, resources, and tools designed specifically
            for your journey.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuresData.map((feature) => (
            <div
              key={feature.id}
              className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
            >
              <div
                className={`h-12 w-12 ${feature.iconBgColor} rounded-lg flex items-center justify-center mb-4`}
              >
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground mb-4">
                {feature.description}
              </p>
              <ul className="space-y-2">
                {feature.features.map((item, index) => (
                  <li key={index} className="flex items-center">
                    <Check className={`h-5 w-5 ${feature.iconColor} mr-2`} />
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
