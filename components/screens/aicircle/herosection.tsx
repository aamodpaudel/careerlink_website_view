"use client";

import { Button } from "@/components/ui/button";
import { COMMUNITY_URL } from "@/consts";
import { ArrowRight } from "lucide-react";
import Link from "next/link";


export default function HomePage() {
  // Dynamic stats data
  // const stats = [
  //   {
  //     icon: Users,
  //     value: 10,
  //     suffix: "+",
  //     label: "Circles in Progress",
  //     bg: "bg-pink-100",
  //     color: "text-pink-600",
  //   },
  //   {
  //   value: 20,
  //     suffix: "+",
  //     label: "Upcoming Circles",
  //     bg: "bg-blue-100",
  //     color: "text-blue-600",
  //   },
  //   {
  //     icon: Globe,
  //     value: 25,
  //     suffix: "+",
  //     label: "Countries Covered",
  //     bg: "bg-green-100",
  //     color: "text-green-600",
  //   },
  //   {
  //     icon: Rocket,
  //     value: 1500,
  //     suffix: "+",
  //     label: "Learners Impacted",
  //     bg: "bg-purple-100",
  //     color: "text-purple-600",
  //   },
  // ];

  return (
    <section className="pt-16 pb-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* LEFT CONTENT */}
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

          {/* RIGHT CONTENT (Dynamic Stats) */}
          <div className="relative">
            <div className="relative bg-gray-50 rounded-2xl p-8 border border-gray-200">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-gray-900 text-lg">
                    AI Learning with Flexibility
                  </h3>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center space-x-4 p-4 bg-background/60 rounded-2xl border border-pink-600 transition-all duration-300 group hover:bg-pink-50">
                    <div className="inline-flex items-center justify-center rounded-2xl bg-white border border-pink-600 text-pink-600 px-3 py-1.5 min-w-[48px] font-semibold transition-colors duration-300">
                      <span className="text-sm">1</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-muted-foreground">Variety of circles based on complexity level</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 p-4 bg-background/60 rounded-2xl border border-pink-600 transition-all duration-300 group hover:bg-pink-50">
                    <div className="inline-flex items-center justify-center rounded-2xl bg-white border border-pink-600 text-pink-600 px-3 py-1.5 min-w-[48px] font-semibold transition-colors duration-300">
                      <span className="text-sm">2</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-muted-foreground">Adjustable starting date according to your schedule</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 p-4 bg-background/60 rounded-2xl border border-pink-600 transition-all duration-300 group hover:bg-pink-50">
                    <div className="inline-flex items-center justify-center rounded-2xl bg-white border border-pink-600 text-pink-600 px-3 py-1.5 min-w-[48px] font-semibold transition-colors duration-300">
                      <span className="text-sm">3</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-muted-foreground">Location preferences & learning modality set by you</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* END RIGHT */}
        </div>
      </div>
    </section>
  );
}
