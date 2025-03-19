interface StatProps {
  value: number;
  suffix: string;
  description: string;
}

const stats: StatProps[] = [
  {
    value: 87,
    suffix: "%",
    description: "of organization report AI implementation success",
  },
  {
    value: 3.5,
    suffix: "x",
    description: "faster market response with AI-driven insights",
  },
  {
    value: 60,
    suffix: "%",
    description: "cost reduction in operational processes",
  },
];

export default function ImpactSection() {
  return (
    <section className="py-12 max-w-7xl mx-auto md:text-center">
      <h2 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none md:p-2">
        AI&apos;s <span className="text-pink-600">Impact</span> on Organizations
      </h2>
      <p className="text-muted-foreground md:text-xl py-2 md:mb-16 max-w-2xl mx-auto text-lg">
        AI is reshaping industries. Will your organization thrive or fall behind?
        Stay ahead with our expert guidance.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 py-8 text-left">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>
    </section>
  );
}

function StatCard({ value, suffix, description}: StatProps) {
  return (
    <div className="px-6 py-8 rounded-lg bg-amber-500/15">
      <div className="text-4xl font-bold text-slate-600 mb-6">
        {value.toLocaleString()}
        {suffix}
      </div>
      <div className="text-gray-700">{description}</div>
    </div>
  );
}
