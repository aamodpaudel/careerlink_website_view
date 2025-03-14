import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type React from "react";

type TopicCardProps = {
  topic: {
    id: string;
    title: string;
    icon?: React.ReactNode;
  };
};

export default function TopicCard({ topic }: TopicCardProps) {
  return (
    <Link href="/portal" passHref>
      <div className="bg-amber-600/15 rounded-lg p-6">
        <h3 className="text-xl text-slate-700 font-bold mb-2">{topic.title}</h3>
        <div className="flex items-center text-gray-700">
          <span>Explore Circles</span>
          <ArrowRight className="ml-2 h-4 w-4" />
        </div>
      </div>
    </Link>
  );
}
