import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
type CircleLeader = {
  name: string;
  title: string;
  avatar: string;
};

type FeaturedCircle = {
  id: string;
  badge: string;
  title: string;
  description: string;
  leader: CircleLeader;
  href: string;
};
type Topic = {
  id: string;
  title: string;
};

const topics: Topic[] = [
  { id: "topic-1", title: "Artificial Intelligence" },
  { id: "topic-2", title: "Business Strategy" },
  { id: "topic-3", title: "Data Science" },
  { id: "topic-4", title: "Leadership" },
  { id: "topic-5", title: "Design" },
  { id: "topic-6", title: "Engineering" },
];
const featuredCircles: FeaturedCircle[] = [
  {
    id: "circle-1",
    badge: "Popular",
    title: "Generative AI - Understanding the Disruptive Technology!",
    description:
      "Join the circle to learn about the latest advancements in AI and how it is shaping the future",
    leader: {
      name: "Thakur Gyawali",
      title: "Senior Director, Solution Engineering and DevOps",
      avatar:
        "https://starleaders.s3.amazonaws.com/media/account_pictures/f408ef070291a10151f3730c5ef8cc64d53ff092-picture.png",
    },
    href: "https://gps.careerlink.ai/org/genai-interactive-webinars-74f99d388d",
  },
  {
    id: "circle-2",
    badge: "Popular",
    title: " Leading the AI - Driven Organization and Driving Innovation",
    description:
      " Learn how to lead an AI-driven organization and drive innovation",
    leader: {
      name: "Thakur Gyawali",
      title: "Senior Director, Solution Engineering and DevOps",
      avatar:
        "https://starleaders.s3.amazonaws.com/media/account_pictures/f408ef070291a10151f3730c5ef8cc64d53ff092-picture.png",
    },
    href: "https://ai.careerlink.ai/org/leading-the-ai-driven-organization-77f0413d7f",
  },
];
function CircleCard({ circle }: { circle: FeaturedCircle }) {
  return (
    <div className="border border-gray-200 rounded-lg p-6">
      <div className="mb-4">
        <span className="bg-pink-600 text-white text-sm font-medium px-3 py-1 rounded-full">
          {circle.badge}
        </span>
      </div>

      <h3 className="text-xl font-bold mb-2">{circle.title}</h3>
      <p className="text-gray-600 mb-6">{circle.description}</p>

      <div className="flex items-center mb-6">
        <Image
          src={circle.leader.avatar || "/placeholder.svg"}
          alt={circle.leader.name}
          width={48}
          height={48}
          className="rounded-full mr-3"
        />
        <div>
          <p className="font-medium">{circle.leader.name}</p>
          <p className="text-gray-500 text-sm">{circle.leader.title}</p>
        </div>
      </div>

      <Link
        href={circle.href}
        className="flex items-center justify-center bg-emerald-600 text-white py-3 px-4 rounded-md hover:bg-emerald-600 transition-colors"
      >
        <span>Join Circle</span>
        <ArrowRight className="ml-2 h-4 w-4" />
      </Link>
    </div>
  );
}
function TopicCard({ topic }: { topic: Topic }) {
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
export default function FeaturedCircles() {
  return (
    <>
      <div className="px-4 md:px-6 py-12  flex flex-col text-center items-center justify-center gap-8">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter max-w-lg">
          Featured <span className="text-pink-600">Circles</span>
        </h1>
      </div>
      <div className="max-w-5xl mx-auto px-4 py-12 ">
        <div className="grid md:grid-cols-2 gap-6 mb-24">
          {featuredCircles.map((circle) => (
            <CircleCard key={circle.id} circle={circle} />
          ))}
        </div>
      </div>
      <div className="px-4 md:px-6 py-12  flex flex-col text-center items-center justify-center gap-8">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter max-w-lg">
          Browse by <span className="text-pink-600">Topic</span>
        </h1>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-12 hover:cursor-pointer">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {topics.map((topic) => (
            <TopicCard key={topic.id} topic={topic} />
          ))}
        </div>
      </div>
    </>
  );
}
