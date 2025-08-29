interface StatProps {
  year: number;
  value: number;
  suffix: string;
  description: string;
  source: string;
}

const stats: StatProps[] = [
  {
    year: 2029,
    value: 80,
    suffix: "%",
    description:
      "of common customer service issues will be autonomously resolved by agentic AI, reducing operational costs by 30%",
    source: "Gartner",
  },
  {
    year: 2028,
    value: 33,
    suffix: "%",
    description: "of enterprise software applications will include agentic AI",
    source: "Gartner",
  },
  {
    year: 2028,
    value: 15,
    suffix: "%",
    description: "of day-to-day work decisions will be made by agentic AI",
    source: "Gartner",
  },
  {
    year: 2028,
    value: 75,
    suffix: "%",
    description:
      "of enterprise software engineers will use AI code assistants, up from less than 10% in early 2023",
    source: "Gartner",
  },
  {
    year: 2029,
    value: 10,
    suffix: "%",
    description:
      "of global boards will use AI guidance to challenge executive decisions that are material to their business",
    source: "Gartner",
  },
  {
    year: 2028,
    value: 40,
    suffix: "%",
    description:
      "of CIOs will demand guardian agents to autonomously track, oversee or contain AI agent actions",
    source: "Gartner",
  },
  {
    year: 2025,
    value: 25,
    suffix: "%",
    description:
      "of companies using gen AI will launch agentic AI pilots, growing to 50% in 2027",
    source: "Deloitte",
  },
];

export default function ImpactSection() {
  const firstRow = stats.slice(0, 4);
  const secondRow = stats.slice(4, 7);

  return (
    <section className="py-8 max-w-7xl mx-auto px-4">
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
          The Future with <span className="text-pink-600">Agentic AI</span>
        </h2>
        <p className="text-muted-foreground md:text-xl py-1 max-w-2xl mx-auto text-lg">
          Industry predictions show how agentic AI will transform organizations
          in the coming years
        </p>
      </div>

      {/* Top row (4 cards) */}
      <div className="flex justify-center gap-4 flex-wrap">
        {firstRow.map((stat, index) => (
          <div
            key={index}
            className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all group w-64"
          >
            <div className="text-center space-y-2">
              <div className="bg-amber-50 p-4 rounded-lg transition-colors">
                <div className="text-3xl font-bold text-amber-600">
                  {stat.value}
                  <span className="text-xl">{stat.suffix}</span>
                </div>
              </div>
              <div className="space-y-1">
                <div className="text-xs text-amber-600 font-medium">
                  {stat.year}
                </div>
                <p className="text-slate-700 text-sm leading-relaxed">
                  {stat.description}
                </p>
                <p className="text-xs text-slate-400 font-medium">
                  — {stat.source}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom row (3 cards, centered) */}
      <div className="flex justify-center gap-4 mt-6 flex-wrap">
        {secondRow.map((stat, index) => (
          <div
            key={index}
            className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all group w-64"
          >
            <div className="text-center space-y-2">
              <div className="bg-amber-50 p-4 rounded-lg">
                <div className="text-3xl font-bold text-amber-600">
                  {stat.value}
                  <span className="text-xl">{stat.suffix}</span>
                </div>
              </div>
              <div className="space-y-1">
                <div className="text-xs text-amber-600 font-medium">
                  {stat.year}
                </div>
                <p className="text-slate-700 text-sm leading-relaxed">
                  {stat.description}
                </p>
                <p className="text-xs text-slate-400 font-medium">
                  — {stat.source}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

