import { fetchJobs } from "@/services/api/jobs";
import JobCard from "@/components/careers/job-card";
import { Briefcase, Users, Rocket } from "lucide-react";
import { Job } from "@/types/jobs";

export const metadata = {
  title: "Careers - Join Our Team | Careerlink",
  description:
    "Explore exciting internship opportunities at Careerlink. Join our team of innovators and help shape the future of AI-driven career development.",
};

export default async function CareersPage() {
  let jobs: Job[] = [];
  let error: string | null = null;

  try {
    const response = await fetchJobs();
    jobs = response.data;
  } catch (err) {
    error = "Failed to load job listings. Please try again later.";
    console.error(err);
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-white border-b py-16 md:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-gray-900">
              Build Your <span className="text-pink-600">Future</span> with
              Careerlink
            </h1>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
              Join our mission to empower students and professionals worldwide
              with AI-driven career development tools. We&apos;re looking for
              passionate interns ready to make an impact.
            </p>
          </div>
        </div>
      </section>

      {/* Jobs Listing Section */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-7xl mx-auto">
            <div className="mb-8 text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
                Open Positions
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Explore our current internship opportunities and find the
                perfect fit for your skills and interests.
              </p>
            </div>

            {error ? (
              <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
                <p className="text-red-600 font-medium">{error}</p>
              </div>
            ) : jobs.length === 0 ? (
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-12 text-center">
                <Briefcase className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-700 mb-2">
                  No Open Positions
                </h3>
                <p className="text-gray-600">
                  We don&apos;t have any open positions at the moment. Check
                  back soon!
                </p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {jobs.map((job) => (
                  <JobCard key={job.id} job={job} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Why Join Section */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
              Why Join Careerlink?
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-pink-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Rocket className="h-8 w-8 text-pink-600" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">
                  Cutting-Edge AI
                </h3>
                <p className="text-gray-600">
                  Work on real-world AI projects including audio-video
                  generation, NLP, and multimodal systems.
                </p>
              </div>
              <div className="text-center">
                <div className="bg-pink-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-pink-600" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">
                  Expert Mentorship
                </h3>
                <p className="text-gray-600">
                  Learn directly from industry experts and experienced
                  researchers in AI and machine learning.
                </p>
              </div>
              <div className="text-center">
                <div className="bg-pink-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Briefcase className="h-8 w-8 text-pink-600" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">
                  Global Impact
                </h3>
                <p className="text-gray-600">
                  Build solutions that empower creators, educators, and
                  professionals worldwide.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-pink-50 to-purple-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Don&apos;t See a Perfect Fit?
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              We&apos;re always looking for talented individuals. Send us your
              resume and tell us how you can contribute to our mission.
            </p>
            <a
              href="mailto:contact@careerlink.ai"
              className="inline-block bg-pink-600 hover:bg-pink-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors duration-200"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
