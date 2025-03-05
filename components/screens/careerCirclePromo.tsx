import { ArrowRight } from "lucide-react";
import { Button } from "../ui/button";
import Link from "next/link";

export default function careerCirclePromo() {
  return (
    <div className="min-h-[50vh] flex items-center justify-center bg-pink-50/50 rounded-2xl">
      <div className="max-w-2xl mx-auto text-center px-4 py-16 sm:py-24">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
          Ready to <span className="text-pink-600">Grow?</span>
        </h1>
        <p className="mt-6 text-lg leading-8 text-gray-700">
          Join a Career Circle today and take the next step in your professional
          journey.
        </p>
        <div className="mt-10">
          <Link href="/get-started">
            <Button
              size="lg"
              className="mt-6 bg-pink-600 hover:bg-pink-700 text-lg hover:cursor-pointer h-14 w-full md:w-auto"
            >
              Find your Circle <ArrowRight className="ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
