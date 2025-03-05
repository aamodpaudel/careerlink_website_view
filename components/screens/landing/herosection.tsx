import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CAREERLINK_VIDEO_URL } from "@/consts";
import {
  ArrowRight,
  Award,
  BrainCircuit,
  Briefcase,
  CheckCircle,
  Lightbulb,
  Sparkles,
  Users,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Herosection() {
  return (
    <>
      <section className="relative md:min-h-screen pt-8 flex md:items-center overflow-hidden">
        <div className="relative">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
            <div className="flex flex-col justify-center space-y-8">
              <Badge
                variant="secondary"
                className="w-fit bg-amber-50 text-amber-600 hover:bg-amber-50 text-sm"
              >
                <Sparkles className="mr-1 h-4 w-4" /> AI POWERED
              </Badge>
              <div className="space-y-6">
                <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                  Your <span className="text-pink-600">Career Journey </span>
                  <br />
                  Starts Here
                </h1>
                <p className="text-muted-foreground md:text-xl">
                  Connect with the community, tools, and support you need for a
                  better way to build your career
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <Link href="/get-started">
                  <Button
                    size="lg"
                    className="bg-pink-600 hover:bg-pink-700 text-lg hover:cursor-pointer h-14 w-full md:w-auto"
                  >
                    Get Started <ArrowRight className="ml-2" />
                  </Button>
                </Link>
              </div>
            </div>

            <div className=" -z-20 relative h-[300px] md:h-[600px] scale-[0.5] lg:scale-95 order-first lg:order-last">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-5/12 w-[750px] h-[750px] rounded-full bg-gradient-to-b from-pink-100 to-white opacity-80"></div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-5/12 w-[600px] h-[600px] rounded-full bg-gradient-to-b from-pink-200 to-white opacity-70"></div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-5/12 w-[450px] h-[450px] rounded-full bg-gradient-to-b from-pink-300 to-white opacity-70"></div>

              <Image
                src="/images/hero-girl-min.png"
                alt="Hero Image"
                width={400}
                height={400}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
              />
              <Image
                src="/images/hero-avatar-1.png"
                alt="Hero Image"
                width={70}
                height={70}
                className="absolute border-8 border-white rounded-full top-1/12 left-10/12 -translate-x-2/3 -translate-y-4/12"
              />
              <Image
                src="/images/hero-avatar-2.png"
                alt="Hero Image"
                width={70}
                height={70}
                className="absolute border-8 border-white rounded-full top-1/12 right-9/12 -translate-x-1/6 -translate-y-4/12"
              />
              <div className="absolute top-1/3 left-8/12 transform translate-x-6/12 -translate-y-1/12 flex items-center space-x-2 bg-white p-3 rounded-xl shadow-lg">
                <BrainCircuit className="text-pink-600" size={24} />
                <span className="text-sm font-medium">AI Career Assistant</span>
              </div>
              <div className="absolute top-7/12 left-2/12 transform -translate-x-10/12 translate-y-5/12 flex items-center space-x-2 bg-white p-3 rounded-xl shadow-lg">
                <Users className="text-blue-600" size={24} />
                <span className="text-sm font-medium">50K+ Users</span>
              </div>
              <div className="absolute top-11/12 right-2/3 transform -translate-x-1/3 -translate-y-6/12 flex items-center space-x-2 bg-white p-3 rounded-xl shadow-lg">
                <Award className="text-green-600" size={24} />
                <span className="text-sm font-medium">Top Career Tool</span>
              </div>
              <div className="absolute top-4/12 left-1/12 transform -translate-x-4/12 -translate-y-2/12 flex items-center space-x-2 bg-white p-3 rounded-xl shadow-lg">
                <Briefcase className="text-yellow-600" size={24} />
                <span className="text-sm font-medium">1000+ Jobs Matched</span>
              </div>
              <div className="absolute top-11/12 left-9/12 transform -translate-x-3/12 -translate-y-1/2 flex items-center space-x-2 bg-white p-3 rounded-xl shadow-lg">
                <Lightbulb className="text-purple-600" size={24} />
                <span className="text-sm font-medium">Career Insights</span>
              </div>
              <div className="absolute bottom-1/4 left-9/12 transform translate-x-2/12 -translate-y-8/12 flex items-center space-x-2 bg-white p-3 rounded-xl shadow-lg">
                <CheckCircle className="text-teal-600" size={24} />
                <span className="text-sm font-medium">Success Stories</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="lg:min-h-screen mt-12 lg:-mt-23 ">
        <div className="aspect-video w-full">
          <video
            controls
            className="object-cover w-full h-full rounded-3xl drop-shadow-3xl"
            poster="/images/landing-thumbnail.png"
          >
            <source src={CAREERLINK_VIDEO_URL} type="video/mp4" />
          </video>
        </div>
      </section>
    </>
  );
}
