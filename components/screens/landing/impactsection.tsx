interface StatProps {
  value: number;
  suffix: string;
  description: string;
  subtext?: string;
}

const stats: StatProps[] = [
  {
    value: 50000,
    suffix: "+",
    description: "Registered Community Members",
    subtext: "From 25+ countries",
  },
  {
    value: 45000,
    suffix: "+",
    description: "Career GPS Consultations",
    subtext: "Personalized Career Advice",
  },
  {
    value: 10,
    suffix: "+",
    description: "Business GPS Consultations",
    subtext: "AI Investment and Talent Strategy",
  },
  {
    value: 25,
    suffix: "+",
    description: "Career Circles Completed",
    subtext: "Collaboration on Trending topics",
  },
];

export default function ImpactSection() {
  return (
    <section className="py-12 max-w-7xl mx-auto md:text-center">
      <h2 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none md:p-2">
        Our <span className="text-pink-600">Impact</span>
      </h2>
      <p className="text-muted-foreground md:text-xl py-2 md:mb-16 max-w-2xl mx-auto text-lg">
        Join thousands of professionals who have already transformed their
        careers with Careerlink
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 py-8">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>
    </section>
  );
}

function StatCard({ value, suffix, description, subtext }: StatProps) {
  return (
    <div className="px-6 py-8 rounded-lg bg-amber-500/15">
      <div className="text-4xl font-bold text-slate-600 mb-6">
        {value.toLocaleString()}
        {suffix}
      </div>
      <div className="text-gray-700">{description}</div>
      {subtext && (
        <div className="text-sm text-muted-foreground">{subtext}</div>
      )}
    </div>
  );
}
