import Image from "next/image";

const items = [
  {
    img: "/about_us_images/about_us_1.png",
    title: "The Universal Challenge",
    text: (
      <>
        <p>
          We all stand at the same crossroads, facing a fog of endless career
          possibilities. The <strong>traditional map</strong>, relying on luck,
          limited advice, and unequal access, is broken, leaving incredible
          potential untapped and futures uncertain.
        </p>
      </>
    ),
  },
  {
    img: "/about_us_images/about_us_2.png",
    title: "Your Personal AI Compass",
    text: (
      <>
        <p>
          We believe the first step isn&apos;t just looking at the map;
          it&apos;s understanding the traveler. Our{" "}
          <strong>AI Copilots and Coaches</strong> act as your personal compass,
          evaluating your unique strengths and passions to reveal career
          destinations you were meant to explore.
        </p>
      </>
    ),
  },
  {
    img: "/about_us_images/about_us_3.png",
    title: "Charting Your Course",
    text: (
      <>
        <p>
          Clarity is about focus. Once your destination is in sight, we help you
          chart the most effective route. You select specific{" "}
          <strong>AI use cases</strong> that directly align with your career
          objectives, turning broad ambition into a concrete, actionable plan.
        </p>
      </>
    ),
  },
  {
    img: "/about_us_images/about_us_4.png",
    title: "Journeying Together",
    text: (
      <>
        <p>
          A great journey is never taken alone. Our{" "}
          <strong>Career Circles</strong> connect you with peers on a similar
          path. Here, you develop skills collaboratively, solve real-world
          challenges together, and build a network that moves forward with you
          in your journey.
        </p>
      </>
    ),
  },
  {
    img: "/about_us_images/about_us_5.png",
    title: "Building with New Tools",
    text: (
      <>
        <p>
          A plan is only as good as the action you take. We provide the tools to
          build your future, brick by brick. With curated{" "}
          <strong>AI tools and industry-standard prompt books</strong>, you can
          practice, iterate, and master the skills that turn your career vision
          into reality.
        </p>
      </>
    ),
  },
  {
    img: "/about_us_images/about_us_6.png",
    title: "Your Future, Redefined.",
    text: (
      <>
        <p>
          Careerlink was built to replace confusion with confidence. We are your
          personal assistant in the age of AI, democratizing the resources you
          need to not just find a path, but to create it.
        </p>
        <p>
          <strong>Your journey starts now.</strong>
        </p>
      </>
    ),
  },
];

export default function StoryJourney() {
  return (
    <section className="pt-6 pb-8 md:pt-10 md:pb-12 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        {items.map((item, idx) => (
          <div key={item.title}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center mb-16">
              <div className="flex justify-center md:justify-start">
                <div className="relative w-80 h-56 md:w-[36rem] md:h-[24rem] rounded-lg overflow-hidden shadow-md bg-white">
                  <Image
                    src={item.img}
                    alt={item.title}
                    fill
                    className={idx === 0 ? "object-contain object-center" : "object-contain object-center"}
                    style={idx === 0 ? { transform: "scale(0.86)" } : undefined}
                    sizes="(max-width: 768px) 90vw, 40vw"
                  />
                </div>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-semibold mb-4 text-[#db2777]">
                  {item.title}
                </h3>
                <div className="text-gray-600 leading-relaxed">{item.text}</div>
              </div>
            </div>

            {idx < items.length - 1 && (
              <div className="w-full">
                <div className="w-full h-px my-6 bg-gradient-to-r from-transparent via-gray-300 to-transparent" />
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
