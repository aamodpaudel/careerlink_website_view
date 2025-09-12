import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { COMMUNITY_URL } from "@/consts";
import {
  ArrowRight,
  Target,
  Lightbulb,
  CheckCircle,
  Brain,
} from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  return (
    <section className="pt-16 pb-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-6">
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight text-balance">
                Learn <span className="text-pink-600">AI</span> in
                <span className="text-pink-600"> Circles</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                A Circle is a tight-knit cohort where you solve real use cases
                with peers, guided by a Circle Leader. 
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                asChild
                size="lg"
                className="bg-pink-600 hover:bg-pink-700 text-white px-8 py-3 font-medium"
              >
                <Link href="/apply-aitraining">
                  Apply for Training
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-gray-300 text-gray-700 hover:bg-gray-50 px-8 py-3 font-medium bg-transparent"
              >
                <Link
                  href={COMMUNITY_URL + "/circles"}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Find Your Circles
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="relative bg-gray-50 rounded-2xl p-8 border border-gray-200">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-gray-900 text-lg">
                    Current Circle
                  </h3>
                  <Badge className="bg-pink-100 text-pink-800">
                    In Progress
                  </Badge>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center space-x-3 p-3 bg-white rounded-lg border border-gray-100">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <Brain className="h-4 w-4 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-md font-semibold text-gray-900">
                        AI Fundamentals
                      </p>
                      <p className="text-sm text-gray-500">
                        Week 1-2 • Completed
                      </p>
                    </div>
                    <CheckCircle className="h-4 w-4 text-pink-600" />
                  </div>

                  <div className="flex items-center space-x-3 p-3 bg-white rounded-lg border border-gray-100">
                    <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                      <Lightbulb className="h-4 w-4 text-purple-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-md font-semibold text-gray-900">
                        Practical Applications
                      </p>
                      <p className="text-sm text-gray-500">
                        Week 3-4 • Current
                      </p>
                    </div>
                    <div className="w-4 h-4 bg-pink-600 rounded-full animate-pulse" />
                  </div>

                  <div className="flex items-center space-x-3 p-3 bg-white rounded-lg border border-gray-100 opacity-60">
                    <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                      <Target className="h-4 w-4 text-gray-400" />
                    </div>
                    <div className="flex-1">
                      <p className="text-md font-semibold text-gray-500">
                        Career Integration
                      </p>
                      <p className="text-sm text-gray-400">
                        Week 5-6 • Upcoming
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
