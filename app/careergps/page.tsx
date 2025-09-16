import CareerChargePromo from "@/components/screens/careerChargePromo";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { COMMUNITY_URL } from "@/consts";
import {
  ArrowRight,
  Zap,
  Star,
  Target,
  Lightbulb,
  Code,
  Sparkles,
  Circle,
  MapPin,
  Users,
  Compass,
  CheckCircle,
  User,
  Briefcase,
  Navigation,
} from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Career GPS - Careerlink | AI-Powered Career Navigation",
  description: "Navigate your career with AI-powered guidance. Get personalized career recommendations and build your path to success with Careerlink Career GPS.",
  keywords: ["Careerlink", "Career GPS", "AI Career Navigation", "Career Guidance", "AI Careers", "AI Community", "AI Hub", "AI Circle", "TSC"],
  openGraph: {
    title: "Career GPS - Careerlink | AI-Powered Career Navigation",
    description: "Navigate your career with AI-powered guidance. Get personalized career recommendations and build your path to success with Careerlink Career GPS.",
    url: "https://careerlink.ai/careergps",
    type: "website",
    images: [
      {
        url: "https://starleaders-dev.s3.amazonaws.com/media/group_cover_images/careerlink-banner_r4cW46Q.png",
        width: 1200,
        height: 630,
        alt: "Careerlink Career GPS Platform"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Career GPS - Careerlink | AI-Powered Career Navigation",
    description: "Navigate your career with AI-powered guidance. Get personalized career recommendations and build your path to success with Careerlink Career GPS.",
    images: ["https://starleaders-dev.s3.amazonaws.com/media/group_cover_images/careerlink-banner_r4cW46Q.png"]
  },
  alternates: {
    canonical: "https://careerlink.ai/careergps"
  }
};

export default function HomePage() {
  const careerGPSTypes = [
    {
      name: "Foundational",
      description:
        "Get initial direction for your career path and discover your strengths",
      agents: [
        {
          name: "Interests Exploration Mentor (INSPIRE)",
          description:
            "Match your unique career destinations based on passions & strengths.",
          link: "https://gps.careerlink.ai/careergps/interest-explorer-3139cddc3a",
        },
        {
          name: "AI Readiness Assistant (CLAIRA)",
          description:
            "Future-proof your career against AI disruption assessing current AI level!",
          link: "https://gps.careerlink.ai/careergps/ai-career-navigator-30bca01bbe",
        },
      ],
    },
    {
      name: "Career Navigator",
      description:
        "After initial direction, now navigate your career path with strategic guidance and actionable steps",
      agents: [
        {
          name: "Map Individual Routes to Advancement (MIRA)",
          description:
            "Plan your next steps towards career enhancement, transitions & decisions.",
          link: "https://gps.careerlink.ai/careergps/career-navigator-6d727c198e",
        },
      ],
    },
    {
      name: "Role Specific GPS",
      description:
        "All the agents tailored to your specific role and industry requirements",
      agents: [
        {
          name: "Startup Ideas and Team Finder",
          description:
            "Find the right co-founders, advisors, and board members to launch and grow startup.",
          link: "https://gps.careerlink.ai/careergps/startup-team-builder-7ac6927200",
        },
        {
          name: "Jobs & Internships Finder",
          description:
            "Get a personalized list of applications to decide on your next employment.",
          link: "https://gps.careerlink.ai/careergps/jobs-internships-finder-35a22c6e76",
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Decorative Icons */}
      <div className="absolute inset-0 pointer-events-none hidden lg:block">
        <div className="absolute top-16 right-20 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
          <Zap className="w-6 h-6 text-blue-600" />
        </div>
        <div className="absolute top-32 left-16 w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
          <Star className="w-5 h-5 text-purple-600 fill-current" />
        </div>
        <div className="absolute top-1/2 right-32 w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
          <Target className="w-5 h-5 text-green-600" />
        </div>
        <div className="absolute bottom-32 right-16 w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
          <Lightbulb className="w-6 h-6 text-yellow-600" />
        </div>
        <div className="absolute top-1/2 left-20 w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center">
          <Code className="w-5 h-5 text-pink-600" />
        </div>
        <div className="absolute bottom-40 left-32 w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
          <Sparkles className="w-4 h-4 text-orange-600" />
        </div>
        <div className="absolute top-20 left-1/3 w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center">
          <Circle className="w-2 h-2 text-indigo-600 fill-current" />
        </div>
        <div className="absolute bottom-20 right-1/3 w-8 h-8 bg-teal-100 rounded-full flex items-center justify-center">
          <Circle className="w-3 h-3 text-teal-600 fill-current" />
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen px-4">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            <span className="text-balance">
              Career<span className="text-pink-600">GPS</span>
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            Your AI Career Compass: Map your career path with AI Copilots.
            Discover Use cases, find your circle and take the next step with
            confidence.
          </p>

          {/* Decorative line */}
          <div className="w-16 h-1 bg-pink-600 mx-auto mb-12 rounded-full"></div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              asChild
              size="lg"
              className="bg-pink-600 hover:bg-pink-700 text-white px-8 py-6 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200 w-full md:w-auto"
            >
              <Link href={COMMUNITY_URL + "/careergps"}>
                View CareerGPS
                <Compass className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-2 border-pink-600 text-pink-600 hover:text-pink-600 px-8 py-6 text-lg font-semibold transition-all duration-200 hover:bg-pink-50 bg-transparent w-full md:w-auto"
            >
              <Link href={COMMUNITY_URL + "/circles"}>
                Find a Circle
                <Users className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>

      <div className="relative z-10 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
              How <span className="text-pink-600">CareerGPS </span>
              Works
            </h1>
            <p className="text-xl text-slate-600 max-w-xl pt-2 mx-auto">
              A systematic approach to navigate your career with AI guidance
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center hover:shadow-lg transition-shadow duration-200 flex flex-col h-full">
              <CardHeader className="flex-grow">
                <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <User className="w-6 h-6 text-pink-600" />
                </div>
                <CardTitle className="text-xl font-semibold text-gray-900">
                  Profile & Goals
                </CardTitle>
              </CardHeader>
              <CardContent className="mt-auto">
                <CardDescription className="text-gray-600 leading-relaxed">
                  Share your goals, industry and target outcomes to create your
                  personalized career profile.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow duration-200 flex flex-col h-full">
              <CardHeader className="flex-grow">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Briefcase className="w-6 h-6 text-blue-600" />
                </div>
                <CardTitle className="text-xl font-semibold text-gray-900">
                  Role Specific Suggestions
                </CardTitle>
              </CardHeader>
              <CardContent className="mt-auto">
                <CardDescription className="text-gray-600 leading-relaxed">
                  See where AI adds value to your daily work with tailored
                  recommendations for your role.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow duration-200 flex flex-col h-full">
              <CardHeader className="flex-grow">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="w-6 h-6 text-green-600" />
                </div>
                <CardTitle className="text-xl font-semibold text-gray-900">
                  Use Case Matches
                </CardTitle>
              </CardHeader>
              <CardContent className="mt-auto">
                <CardDescription className="text-gray-600 leading-relaxed">
                  Get concrete problems to solve, with prompts and steps
                  tailored to your specific needs.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow duration-200 flex flex-col h-full">
              <CardHeader className="flex-grow">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-purple-600" />
                </div>
                <CardTitle className="text-xl font-semibold text-gray-900">
                  Circle & Tool Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent className="mt-auto">
                <CardDescription className="text-gray-600 leading-relaxed">
                  Get matched to Circles, mentors and tools to execute your
                  career plan effectively.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <div className="relative z-10 py-20 px-4 bg-gray-50 mt-25">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
              What <span className="text-pink-600">You </span>
              Get
            </h1>
            <p className="text-xl text-slate-600 max-w-xl pt-2 mx-auto">
              Comprehensive career guidance tailored to your unique path{" "}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center hover:shadow-lg transition-shadow duration-200 flex flex-col h-full">
              <CardHeader className="flex-grow">
                <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-8 h-8 text-pink-600" />
                </div>
                <CardTitle className="text-2xl font-semibold text-gray-900 mb-4">
                  Personalized Roadmap
                </CardTitle>
                <CardDescription className="text-gray-600 leading-relaxed text-lg">
                  Step by step plan for your next 30-60-90 days with clear
                  milestones and actionable tasks.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow duration-200 flex flex-col h-full">
              <CardHeader className="flex-grow">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Briefcase className="w-8 h-8 text-blue-600" />
                </div>
                <CardTitle className="text-2xl font-semibold text-gray-900 mb-4">
                  Role Based Use Cases
                </CardTitle>
                <CardDescription className="text-gray-600 leading-relaxed text-lg">
                  Curated tasks and prompts that fit your work, helping you
                  leverage AI in your daily responsibilities.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow duration-200 flex flex-col h-full">
              <CardHeader className="flex-grow">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-green-600" />
                </div>
                <CardTitle className="text-2xl font-semibold text-gray-900 mb-4">
                  Circle & Tool Matching
                </CardTitle>
                <CardDescription className="text-gray-600 leading-relaxed text-lg">
                  Recommendations to learn with peers and build faster through
                  community connections and tools.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </div>

      <div className="relative z-10 py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
              Our <span className="text-pink-600">CareerGPS </span>
              Types
            </h1>
            <p className="text-xl text-slate-600 max-w-md pt-2 mx-auto">
              Choose the right AI agents for your career stage and goals
            </p>
          </div>

          <div className="space-y-12">
            {careerGPSTypes.map((type, index) => (
              <Card
                key={index}
                className="hover:shadow-lg transition-shadow duration-200"
              >
                <CardHeader>
                  <CardTitle className="text-2xl font-semibold text-gray-900 mb-2">
                    {type.name}
                  </CardTitle>
                  <CardDescription className="text-gray-600 leading-relaxed text-lg mb-6">
                    {type.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {type.agents.map((agent, agentIndex) => (
                      <div
                        key={agentIndex}
                        className="border rounded-lg p-6 hover:bg-gray-50 transition-colors duration-200 flex flex-col h-full"
                      >
                        <div className="flex-grow">
                          <h4 className="text-xl font-semibold text-gray-900 mb-3">
                            {agent.name}
                          </h4>
                          <p className="text-gray-600 leading-relaxed mb-4">
                            {agent.description}
                          </p>
                        </div>
                        <div className="mt-auto">
                          <Link href={agent.link}>
                            <Button
                              variant="outline"
                              size="sm"
                              className="border-pink-600 text-pink-600 hover:bg-pink-50 bg-transparent hover:text-pink-600"
                            >
                              Learn More
                              <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      <div className="relative z-10 py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
              Sample CareerGPS{" "}
              <span className="text-pink-600">Plan/Output</span>
            </h1>
            <p className="text-xl text-slate-600 max-w-md pt-2 mx-auto">
              See what a personalized career plan looks like in action
            </p>
          </div>

          <Card className="max-w-4xl mx-auto hover:shadow-lg transition-shadow duration-200">
            <CardHeader>
              <CardTitle className="text-2xl font-semibold text-gray-900 mb-2">
                For Product Manager in Healthcare
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2 flex items-center">
                  <Target className="w-5 h-5 text-pink-600 mr-2" />
                  Use Case
                </h4>
                <p className="text-gray-600 leading-relaxed">
                  Summarize patient feedback and surface trends to improve
                  product decisions and patient outcomes.
                </p>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2 flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                  Artifacts
                </h4>
                <p className="text-gray-600 leading-relaxed">
                  Insight dashboard, prioritized backlog, draft PRD with
                  data-driven recommendations.
                </p>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2 flex items-center">
                  <Users className="w-5 h-5 text-blue-600 mr-2" />
                  Suggested Circle
                </h4>
                <p className="text-gray-600 leading-relaxed">
                  AI for Product & CX - Connect with other product managers
                  leveraging AI for customer experience.
                </p>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2 flex items-center">
                  <Code className="w-5 h-5 text-purple-600 mr-2" />
                  Tools
                </h4>
                <p className="text-gray-600 leading-relaxed">
                  Retrieval QA, prompt templates, automation agent for
                  continuous feedback analysis.
                </p>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2 flex items-center">
                  <Navigation className="w-5 h-5 text-orange-600 mr-2" />
                  Next 30 Days
                </h4>
                <p className="text-gray-600 leading-relaxed">
                  Run pilot on 1 data set, measuring cycle time -25% improvement
                  in feedback processing and trend identification.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      <CareerChargePromo />
    </div>
  );
}
