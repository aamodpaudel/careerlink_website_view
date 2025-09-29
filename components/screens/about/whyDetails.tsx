import Image from "next/image";

export default function WhyDetails() {
  return (
    <section className="px-6 md:px-12 py-12 md:py-16 rounded-2xl">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6 text-muted-foreground leading-relaxed">
          <p>
            Growing up, we all face the same challenge—standing at the
            crossroads of our future, uncertain about which path to take. High
            school, college, and beyond bring overwhelming decisions with
            endless possibilities.
          </p>

          <p>
            After graduation, the questions only grow bigger:{" "}
            <strong>&lsquo;What&apos;s next?&rsquo;</strong> and{" "}
            <strong>
              &lsquo;How do I make the most of my potential?&rsquo;
            </strong>
            The struggle to find the right opportunities never truly fades.
          </p>

          <p>
            For many, especially those from underserved communities, this lack
            of direction is amplified. Without access to proper guidance,
            insights, or resources, their potential remains untapped.
          </p>

          <div className="relative">
            <div className="absolute left-0 top-0 w-1 h-full bg-pink-600 rounded-full"></div>
            <p className="pl-4 font-medium text-foreground">
              I experienced this challenge at every stage of my journey—and I
              wasn&apos;t alone. That&apos;s why I created{" "}
              <span className="text-pink-600 font-semibold">Careerlink</span>: a
              platform where everyone, regardless of background, can access
              mentorship, clear guidance, and the right opportunities to
              succeed.
            </p>
          </div>
        </div>

        <div className="flex items-center justify-center">
          <div className="relative w-full h-96 rounded-2xl overflow-hidden shadow-lg">
            <Image
              src="/images/why-we-started.jpg"
              alt="Career Journey"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 90vw, 50vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
