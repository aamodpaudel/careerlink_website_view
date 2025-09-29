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
  const stat75 = stats.find((s) => s.value === 75);
  const stat80 = stats.find((s) => s.value === 80);
  // add the requested 90% Capgemini stat (2027)
  const stat90: StatProps = {
    year: 2027,
    value: 90,
    suffix: "%",
    description:
      "of public sector organizations plan to explore, pilot, or implement agentic AI within the next 2-3 years.",
    source: "Capgemini",
  };

  const displayStats = [stat75, stat80, stat90].filter(Boolean) as StatProps[];

  return (
    <section className="py-8 max-w-7xl mx-auto px-4">
      <div className="text-center mb-8">
        <h2 className="text-left md:text-center text-3xl font-bold tracking-tighter sm:text-4xl xl:text-5xl/none mb-2 md:mb-6">
          The Future with <span className="text-pink-600">Agentic AI</span>
        </h2>
        <p className="max-w-2xl text-left md:text-center text-muted-foreground text-lg md:text-xl md:mb-16 mx-auto">
          Industry predictions of agentic AI transforming organizations
        </p>
      </div>

      {/* Display selected stats (75% first, then 80%) as horizontal long rectangles */}
      <div className="flex flex-col items-center gap-6">
        {displayStats.map((stat, index) => (
          <div key={index} className="w-full max-w-4xl">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all group">
              <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
                <div className="flex-shrink-0 bg-amber-50 p-6 rounded-lg flex items-center justify-center md:w-48 md:h-32">
                  <div className="text-4xl md:text-5xl font-bold text-amber-600 leading-none">
                    {stat.value}
                    <span className="text-2xl">{stat.suffix}</span>
                  </div>
                </div>

                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <div className="text-xs text-amber-600 font-medium">{stat.year}</div>
                  </div>
                  <p className="text-slate-700 text-base md:text-lg leading-relaxed mt-2">
                    {stat.description}
                  </p>
                  <p className="text-xs text-slate-400 font-medium mt-4">— {stat.source}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom row removed */}
    </section>
  );
}

