import Link from "next/link";
import { Button } from "../ui/button";
import { ArrowRight } from "lucide-react";

export default function CareerChargePromo() {
  return (
    <div className="min-h-[50vh] flex items-center justify-center bg-pink-50/50 rounded-2xl">
      <div className="max-w-3xl mx-auto text-center px-4 py-16 sm:py-24">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
          Take charge of your career in{" "}
          <span className="text-pink-600">minutes!</span>
        </h1>
        <p className="mt-6 text-lg leading-8 text-gray-700">
          Join 50,000+ professionals using Careerlink to take the next big step.
        </p>
        <div className="mt-10">
          <Link href="https://community.careerlink.ai/careergps">
            <Button
              size="lg"
              className="mt-6 bg-pink-600 hover:bg-pink-700 text-lg hover:cursor-pointer h-14 w-full md:w-auto"
            >
              Try CareerGPS for Free <ArrowRight className="ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
