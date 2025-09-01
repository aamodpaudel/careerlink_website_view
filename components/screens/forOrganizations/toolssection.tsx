import { ArrowRight } from "lucide-react";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { COMMUNITY_URL } from "@/consts";

const tools = [
  {
    name: "Notion AI",
    category: "Productivity & Automation",
    categoryColor: "bg-blue-100 text-blue-800",
    description:
      "AI-powered workspace that helps you write, plan, and organize with intelligent assistance for notes, docs, and project management.",
    link: "https://notion.so",
  },
  {
    name: "Jasper AI",
    category: "Content Generation",
    categoryColor: "bg-green-100 text-green-800",
    description:
      "Jasper is the AI platform that unifies the brand experience, accelerates content velocity, and automates marketing processes.",
    link: "https://jasper.ai",
  },
  {
    name: "ChatGPT",
    category: "Conversational AI & Chatbots",
    categoryColor: "bg-purple-100 text-purple-800",
    description:
      "AI-powered conversational agent that can assist with a variety of tasks, from answering questions to providing recommendations.",
    link: "https://chat.openai.com",
  },
  {
    name: "Grammarly",
    category: "Content Generation",
    categoryColor: "bg-orange-100 text-orange-800",
    description:
      "AI writing assistant that helps improve your writing with grammar checks, tone suggestions, and clarity improvements.",
    link: "https://grammarly.com",
  },
  {
    name: "Otter.ai",
    category: "Audio Generation",
    categoryColor: "bg-teal-100 text-teal-800",
    description:
      "AI-powered meeting transcription and note-taking that captures, transcribes, and summarizes your conversations.",
    link: "https://otter.ai",
  },
  {
    name: "Synthesia",
    category: "Video Generation",
    categoryColor: "bg-red-100 text-red-800",
    description:
      "AI-powered video generation platform that enables you to create professional videos in minutes using text and voice.",
    link: "https://www.synthesia.io/",
  },
];

export default function ToolsSection() {
  return (
    <div className="relative z-10 py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="md:text-center text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none max-w-4xl mx-auto md:p-4">
            AI Tools for <span className="text-pink-600">Organizations </span>
          </h2>
          <p className="md:text-center text-muted-foreground md:text-xl mt-4 md:mb-12 max-w-2xl mx-auto text-lg">
            Discover powerful AI tools to streamline your workflow and boost
            productivity
          </p>
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool, idx) => (
            <Card
              key={idx}
              className="hover:shadow-lg transition-shadow duration-200 flex flex-col h-full"
            >
              <CardHeader className="flex-grow">
                <div className="flex items-center justify-between mb-2">
                  <CardTitle className="text-xl font-semibold text-gray-900">
                    {tool.name}
                  </CardTitle>
                  <span
                    className={`px-2 py-1 ${tool.categoryColor} text-xs font-medium rounded-full whitespace-nowrap`}
                  >
                    {tool.category}
                  </span>
                </div>
                <CardDescription className="text-gray-600 leading-relaxed">
                  {tool.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="mt-auto">
                <Link
                  href={tool.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full hover:text-pink-600 border-pink-600 text-pink-600 hover:bg-pink-50 bg-transparent"
                  >
                    Visit Tool
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href={COMMUNITY_URL + "/ai-tools"}>
            <Button
              variant="default"
              className="w-full sm:w-auto bg-pink-600 text-white hover:bg-pink-700"
            >
              View All Tools
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
