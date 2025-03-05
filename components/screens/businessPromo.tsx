import { ArrowRight } from "lucide-react";
import { Button } from "../ui/button";
import Link from "next/link";

export default function BusinessPromo() {
  return (
    <div className="min-h-[50vh] flex items-center justify-center bg-pink-50/50 rounded-2xl ">
      <div className="max-w-3xl mx-auto text-center px-4 py-16 sm:py-24">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
          Ready to <span className="text-pink-600">Transform</span> Your
          Business?
        </h1>
        <p className="mt-6 text-lg leading-8 text-gray-700">
          Try BusinessGPS to discover how AI can drive growth for your
          organization
        </p>
        <div className="mt-10">
          <Link href="/get-started">
            <Button
              size="lg"
              className="mt-6 bg-pink-600 hover:bg-pink-700 text-lg hover:cursor-pointer h-14 w-full md:w-auto"
            >
              Try BusinessGPS for Free <ArrowRight className="ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
