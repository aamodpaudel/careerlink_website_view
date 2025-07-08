"use client";
import type React from "react";
import { useState } from "react";
import {
  Briefcase,
  GraduationCap,
  Users,
  Target,
  LineChart,
  Award,
  Heart,
  Zap,
  Rocket,
  ChevronUp,
  ChevronDown,
  Plus,
  Send,
} from "lucide-react";
import FeaturedGroups from "../featuredGroup";
import TopicCard from "@/components/topic-card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { COMMUNITY_URL } from "@/consts";

const topics = [
  {
    icon: <Target className="h-5 w-5 text-amber-600" />,
    title: "Career Exploration & Navigation",
    description:
      "Discover your strengths, explore industries, and find the career path that fits you best.",
    expertise: "High School / College Students",
    topic_link: COMMUNITY_URL + "/circles",
  },
  {
    icon: <GraduationCap className="h-5 w-5 text-amber-600" />,
    title: "College Applications & Admissions",
    description:
      "Get step-by-step guidance on crafting standout applications, essays, and securing admissions.",
    expertise: "High School Students",
    topic_link: COMMUNITY_URL + "/circles",
  },
  {
    icon: <Users className="h-5 w-5 text-amber-600" />,
    title: "Research Collaboration",
    description:
      "Connect with like-minded peers, professors, or professionals to work on meaningful research projects.",
    expertise: "College Students / Early Professionals",
    topic_link: COMMUNITY_URL + "/circles",
  },
  {
    icon: <Briefcase className="h-5 w-5 text-amber-600" />,
    title: "Job Readiness & Workplace Skills",
    description:
      "Learn essential job-seeking strategies — from resumes to interviews — and workplace skills that set you apart.",
    expertise: "College Students / Early Professionals",
    topic_link: COMMUNITY_URL + "/circles",
  },
  {
    icon: <Award className="h-5 w-5 text-amber-600" />,
    title: "Leadership Development Pathways",
    description:
      "Build the mindset, communication, and management skills to step into leadership roles.",
    expertise: "Mid-Career Professionals / Emerging Leaders",
    topic_link: COMMUNITY_URL + "/circles",
  },
  {
    icon: <Zap className="h-5 w-5 text-amber-600" />,
    title: "Executive Leadership Mastery",
    description:
      "Sharpen strategic thinking, decision-making, and influence to lead organizations at the top level.",
    expertise: "Senior Professionals / Executives",
    topic_link: COMMUNITY_URL + "/circles",
  },
  {
    icon: <Heart className="h-5 w-5 text-amber-600" />,
    title: "Community Impact & Giving Back",
    description:
      "Leverage your skills and knowledge to mentor, create opportunities, and uplift your community.",
    expertise: "All Career Stages",
    topic_link: COMMUNITY_URL + "/circles",
  },
  {
    icon: <Zap className="h-5 w-5 text-amber-600" />,
    title: "AI Skills for the Future",
    description:
      "Learn how to apply AI tools and technologies to stay ahead in any industry.",
    expertise: "All Career Stages",
    topic_link: COMMUNITY_URL + "/circles",
  },
  {
    icon: <Rocket className="h-5 w-5 text-amber-600" />,
    title: "Innovation & Entrepreneurship Journeys",
    description:
      "Turn your ideas into reality — build, launch, and grow your own venture with an AI edge.",
    expertise: "Early Professionals / Entrepreneurs",
    topic_link: COMMUNITY_URL + "/circles",
  },
  {
    icon: <LineChart className="h-5 w-5 text-amber-600" />,
    title: "Career Growth & Transitions",
    description:
      "Level up your skills, navigate promotions, or pivot into a new field with confidence.",
    expertise: "Early to Mid-Career Professionals",
    topic_link: COMMUNITY_URL + "/circles",
  },
];

export default function FeaturedCareerCircles() {
  const [showAll, setShowAll] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    circleTitle: "",
    description: "",
    targetAudience: "",
    category: "",
    additionalInfo: "",
    contactEmail: "",
  });

  const visibleTopics = showAll ? topics : topics.slice(0, 6);

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log("Circle request submitted:", formData);
    // You can add your API call here
    setIsDialogOpen(false);
    // Reset form
    setFormData({
      circleTitle: "",
      description: "",
      targetAudience: "",
      category: "",
      additionalInfo: "",
      contactEmail: "",
    });
  };

  return (
    <>
      {/* Request Button Section - Add this right after the opening fragment */}
      <section className="bg-gray-50 py-8 border-b">
        <div className="container mx-auto px-4 text-center">
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button
                size="lg"
                className="bg-pink-600 hover:bg-pink-700 text-white px-8 py-3"
              >
                <Plus className="h-4 w-4 mr-2" />
                Request a New Circle
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold text-gray-900">
                  Request a New Circle
                </DialogTitle>
                <DialogDescription className="text-gray-600">
                  Help us understand what kind of circle you'd like to see.
                  We'll review your request and get back to you soon.
                </DialogDescription>
              </DialogHeader>

              <form onSubmit={handleSubmit} className="space-y-6 mt-6">
                <div className="grid gap-4">
                  <div>
                    <Label
                      htmlFor="circleTitle"
                      className="text-sm font-medium"
                    >
                      Circle Title *
                    </Label>
                    <Input
                      id="circleTitle"
                      placeholder="e.g., Data Science for Beginners"
                      value={formData.circleTitle}
                      onChange={(e) =>
                        handleInputChange("circleTitle", e.target.value)
                      }
                      required
                    />
                  </div>

                  <div>
                    <Label
                      htmlFor="description"
                      className="text-sm font-medium"
                    >
                      Description *
                    </Label>
                    <Textarea
                      id="description"
                      placeholder="Describe what this circle would focus on and what members would gain from it..."
                      value={formData.description}
                      onChange={(e) =>
                        handleInputChange("description", e.target.value)
                      }
                      rows={4}
                      required
                    />
                  </div>

                  <div>
                    <Label
                      htmlFor="targetAudience"
                      className="text-sm font-medium"
                    >
                      Target Audience *
                    </Label>
                    <Select
                      value={formData.targetAudience}
                      onValueChange={(value) =>
                        handleInputChange("targetAudience", value)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select target audience" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="high-school">
                          High School Students
                        </SelectItem>
                        <SelectItem value="college">
                          College Students
                        </SelectItem>
                        <SelectItem value="early-professionals">
                          Early Professionals
                        </SelectItem>
                        <SelectItem value="mid-career">
                          Mid-Career Professionals
                        </SelectItem>
                        <SelectItem value="senior-professionals">
                          Senior Professionals
                        </SelectItem>
                        <SelectItem value="all-stages">
                          All Career Stages
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="category" className="text-sm font-medium">
                      Category
                    </Label>
                    <Select
                      value={formData.category}
                      onValueChange={(value) =>
                        handleInputChange("category", value)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="career-development">
                          Career Development
                        </SelectItem>
                        <SelectItem value="technical-skills">
                          Technical Skills
                        </SelectItem>
                        <SelectItem value="leadership">Leadership</SelectItem>
                        <SelectItem value="entrepreneurship">
                          Entrepreneurship
                        </SelectItem>
                        <SelectItem value="industry-specific">
                          Industry Specific
                        </SelectItem>
                        <SelectItem value="personal-development">
                          Personal Development
                        </SelectItem>
                        <SelectItem value="networking">Networking</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label
                      htmlFor="contactEmail"
                      className="text-sm font-medium"
                    >
                      Your Email *
                    </Label>
                    <Input
                      id="contactEmail"
                      type="email"
                      placeholder="your.email@example.com"
                      value={formData.contactEmail}
                      onChange={(e) =>
                        handleInputChange("contactEmail", e.target.value)
                      }
                      required
                    />
                  </div>

                  <div>
                    <Label
                      htmlFor="additionalInfo"
                      className="text-sm font-medium"
                    >
                      Additional Information
                    </Label>
                    <Textarea
                      id="additionalInfo"
                      placeholder="Any additional details, potential topics, or specific needs you'd like to mention..."
                      value={formData.additionalInfo}
                      onChange={(e) =>
                        handleInputChange("additionalInfo", e.target.value)
                      }
                      rows={3}
                    />
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setIsDialogOpen(false)}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    className="flex-1 bg-pink-600 hover:bg-pink-700"
                  >
                    <Send className="h-4 w-4 mr-2" />
                    Submit Request
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </section>

      <FeaturedGroups domain_type="community" group_type="circle" />
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-4xl font-bold tracking-tight text-gray-900 md:text-5xl">
              Browse by <span className="text-pink-600">Topic</span>
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-gray-600">
              Explore circles organized by area of interest and find your
              perfect community
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
            {visibleTopics.map((topic) => (
              <TopicCard key={topic.title} {...topic} />
            ))}
          </div>

          {topics.length > 6 && (
            <div className="mt-8 text-center">
              <Button
                size="lg"
                onClick={() => setShowAll(!showAll)}
                className="px-6 py-2 text-white bg-emerald-600 hover:bg-emerald-700 transition rounded-md"
              >
                {showAll ? "Show Less" : "Show More"}
                {showAll ? (
                  <ChevronUp className="h-4 w-4 ml-2" />
                ) : (
                  <ChevronDown className="h-4 w-4 ml-2" />
                )}
              </Button>
            </div>
          )}

          {/* Request a Circle Section */}
          <div className="mt-16">
            <Card className="bg-gradient-to-r from-pink-50 to-purple-50 border-pink-200">
              <CardContent className="p-8 text-center">
                <div className="mb-4">
                  <Plus className="h-12 w-12 text-pink-600 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Don't see the right circle for you?
                  </h3>
                  <p className="text-gray-600 max-w-2xl mx-auto">
                    We're always looking to create new circles based on
                    community needs. Request a circle and help us build the
                    community you want to be part of.
                  </p>
                </div>

                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                  <DialogTrigger asChild>
                    <Button
                      size="lg"
                      className="bg-pink-600 hover:bg-pink-700 text-white px-8 py-3"
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Still Don't See What You Need?
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle className="text-2xl font-bold text-gray-900">
                        Request a New Circle
                      </DialogTitle>
                      <DialogDescription className="text-gray-600">
                        Help us understand what kind of circle you'd like to
                        see. We'll review your request and get back to you soon.
                      </DialogDescription>
                    </DialogHeader>

                    <form onSubmit={handleSubmit} className="space-y-6 mt-6">
                      <div className="grid gap-4">
                        <div>
                          <Label
                            htmlFor="circleTitle"
                            className="text-sm font-medium"
                          >
                            Circle Title *
                          </Label>
                          <Input
                            id="circleTitle"
                            placeholder="e.g., Data Science for Beginners"
                            value={formData.circleTitle}
                            onChange={(e) =>
                              handleInputChange("circleTitle", e.target.value)
                            }
                            required
                          />
                        </div>

                        <div>
                          <Label
                            htmlFor="description"
                            className="text-sm font-medium"
                          >
                            Description *
                          </Label>
                          <Textarea
                            id="description"
                            placeholder="Describe what this circle would focus on and what members would gain from it..."
                            value={formData.description}
                            onChange={(e) =>
                              handleInputChange("description", e.target.value)
                            }
                            rows={4}
                            required
                          />
                        </div>

                        <div>
                          <Label
                            htmlFor="targetAudience"
                            className="text-sm font-medium"
                          >
                            Target Audience *
                          </Label>
                          <Select
                            value={formData.targetAudience}
                            onValueChange={(value) =>
                              handleInputChange("targetAudience", value)
                            }
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select target audience" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="high-school">
                                High School Students
                              </SelectItem>
                              <SelectItem value="college">
                                College Students
                              </SelectItem>
                              <SelectItem value="early-professionals">
                                Early Professionals
                              </SelectItem>
                              <SelectItem value="mid-career">
                                Mid-Career Professionals
                              </SelectItem>
                              <SelectItem value="senior-professionals">
                                Senior Professionals
                              </SelectItem>
                              <SelectItem value="all-stages">
                                All Career Stages
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <Label
                            htmlFor="category"
                            className="text-sm font-medium"
                          >
                            Category
                          </Label>
                          <Select
                            value={formData.category}
                            onValueChange={(value) =>
                              handleInputChange("category", value)
                            }
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select a category" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="career-development">
                                Career Development
                              </SelectItem>
                              <SelectItem value="technical-skills">
                                Technical Skills
                              </SelectItem>
                              <SelectItem value="leadership">
                                Leadership
                              </SelectItem>
                              <SelectItem value="entrepreneurship">
                                Entrepreneurship
                              </SelectItem>
                              <SelectItem value="industry-specific">
                                Industry Specific
                              </SelectItem>
                              <SelectItem value="personal-development">
                                Personal Development
                              </SelectItem>
                              <SelectItem value="networking">
                                Networking
                              </SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <Label
                            htmlFor="contactEmail"
                            className="text-sm font-medium"
                          >
                            Your Email *
                          </Label>
                          <Input
                            id="contactEmail"
                            type="email"
                            placeholder="your.email@example.com"
                            value={formData.contactEmail}
                            onChange={(e) =>
                              handleInputChange("contactEmail", e.target.value)
                            }
                            required
                          />
                        </div>

                        <div>
                          <Label
                            htmlFor="additionalInfo"
                            className="text-sm font-medium"
                          >
                            Additional Information
                          </Label>
                          <Textarea
                            id="additionalInfo"
                            placeholder="Any additional details, potential topics, or specific needs you'd like to mention..."
                            value={formData.additionalInfo}
                            onChange={(e) =>
                              handleInputChange(
                                "additionalInfo",
                                e.target.value
                              )
                            }
                            rows={3}
                          />
                        </div>
                      </div>

                      <div className="flex gap-3 pt-4">
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => setIsDialogOpen(false)}
                          className="flex-1"
                        >
                          Cancel
                        </Button>
                        <Button
                          type="submit"
                          className="flex-1 bg-pink-600 hover:bg-pink-700"
                        >
                          <Send className="h-4 w-4 mr-2" />
                          Submit Request
                        </Button>
                      </div>
                    </form>
                  </DialogContent>
                </Dialog>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </>
  );
}
