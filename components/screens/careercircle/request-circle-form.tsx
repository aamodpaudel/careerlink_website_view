"use client";
import { useState } from "react";
import type React from "react";

import { Plus, Send, Search, Users, Lightbulb, X } from "lucide-react";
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
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { requestCircle } from "@/services/api/postService";
import { toast } from "sonner";

const targetAudienceOptions = [
  { id: "high-school", label: "High School Students" },
  { id: "college", label: "College Students" },
  { id: "early-professionals", label: "Early Professionals" },
  { id: "mid-career", label: "Mid-Career Professionals" },
  { id: "senior-professionals", label: "Advance Professionals" },
  { id: "all-stages", label: "All Career Stages" },
];

const categoryOptions = [
  {
    id: "ai-foundation-everyday-skills",
    label: "AI Foundation & Everyday Skills",
  },
  { id: "ai-business-productivity", label: "AI for Business & Productivity" },
  {
    id: "ai-innovation-entreprenurship",
    label: "AI in Innovation & Entrepreneurship",
  },
  { id: "ai-talent-career-growth", label: "AI for Talent & Career Growth" },
  {
    id: "ai-leadership-strategy-investment",
    label: "AI in Leadership, Strategy & Investment",
  },
];

export default function RequestCircleButton() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    circleTitle: "",
    description: "",
    targetAudience: [] as string[],
    category: [] as string[],
    additionalInfo: "",
    contactEmail: "",
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleCheckboxChange = (
    field: "targetAudience" | "category",
    value: string,
    checked: boolean
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: checked
        ? [...prev[field], value]
        : prev[field].filter((item) => item !== value),
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsDialogOpen(false);
    requestCircle({
      title: formData.circleTitle,
      description: formData.description,
      target_career_stages: formData.targetAudience.map(
        (audienceId) =>
          targetAudienceOptions.find((opt) => opt.id === audienceId)?.label ||
          ""
      ),
      target_categories: formData.category.map(
        (categoryId) =>
          categoryOptions.find((opt) => opt.id === categoryId)?.label || ""
      ),
      email: formData.contactEmail,
      additional_info: formData.additionalInfo,
    })
      .then(() => {
        toast.success(
          "Your request has been submitted successfully! We'll review it and get back to you soon."
        );
      })
      .catch(() => {
        toast.error(`Failed to submit your request. Please try again later.`);
      });
    setFormData({
      circleTitle: "",
      description: "",
      targetAudience: [],
      category: [],
      additionalInfo: "",
      contactEmail: "",
    });
  };

  return (
    <section className="bg-pink-50 py-12 rounded-2xl">
      <div className="container mx-auto px-4">
        <Card className="max-w-4xl mx-auto  border-pink-200 shadow-lg">
          <CardContent className="p-8">
            <div className="text-center">
              <div className="flex justify-center items-center gap-4 mb-6">
                <div className="p-3 bg-pink-100 rounded-full">
                  <Search className="h-6 w-6 text-pink-600" />
                </div>
                <div className="p-3 bg-pink-100 rounded-full">
                  <Users className="h-6 w-6 text-pink-600" />
                </div>
                <div className="p-3 bg-pink-100 rounded-full">
                  <Lightbulb className="h-6 w-6 text-pink-600" />
                </div>
              </div>

              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Can&apos;t Find the Perfect Circle?
              </h2>

              <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto leading-relaxed">
                No worries! We&apos;re constantly growing our community based on
                member needs. If there&apos;s no circle that matches your
                interests, goals, or career stage, let us know what you&apos;re
                looking for.
              </p>

              <div className="grid md:grid-cols-3 gap-4 mb-8 text-sm">
                <div className="flex items-center justify-center gap-2 text-gray-600">
                  <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
                  <span>Missing your industry?</span>
                </div>
                <div className="flex items-center justify-center gap-2 text-gray-600">
                  <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
                  <span>Need a specific skill focus?</span>
                </div>
                <div className="flex items-center justify-center gap-2 text-gray-600">
                  <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
                  <span>Want a unique community?</span>
                </div>
              </div>

              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button
                    size="lg"
                    className=" text-white px-10 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200 bg-pink-600 hover:bg-pink-700"
                  >
                    <Plus className="h-5 w-5 mr-2" />
                    Request Your Ideal Circle
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[700px] max-h-[85vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle className="text-2xl font-bold text-gray-900">
                      Request a New Circle
                    </DialogTitle>
                    <DialogDescription className="text-gray-600">
                      Help us understand what kind of circle you&apos;d like to
                      see. We&apos;ll review your request and get back to you
                      soon.
                    </DialogDescription>
                  </DialogHeader>

                  <form onSubmit={handleSubmit} className="space-y-6 mt-6">
                    <div className="grid gap-6">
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
                        <Label className="text-sm font-medium mb-3 block">
                          Target Audience *{" "}
                          <span className="text-gray-500 font-normal">
                            (Select all that apply)
                          </span>
                        </Label>

                        {formData.targetAudience.length > 0 && (
                          <div className="flex flex-wrap gap-2 mb-3">
                            {formData.targetAudience.map((audienceId) => {
                              const option = targetAudienceOptions.find(
                                (opt) => opt.id === audienceId
                              );
                              return (
                                <Badge
                                  key={audienceId}
                                  variant="secondary"
                                  className="flex items-center gap-1"
                                >
                                  {option?.label}
                                </Badge>
                              );
                            })}
                          </div>
                        )}

                        <div className="grid md:grid-cols-2 gap-3 p-4 border rounded-lg bg-gray-50">
                          {targetAudienceOptions.map((option) => (
                            <div
                              key={option.id}
                              className="flex items-center space-x-2"
                            >
                              <Checkbox
                                id={`audience-${option.id}`}
                                checked={formData.targetAudience.includes(
                                  option.id
                                )}
                                onCheckedChange={(checked) =>
                                  handleCheckboxChange(
                                    "targetAudience",
                                    option.id,
                                    checked as boolean
                                  )
                                }
                              />
                              <Label
                                htmlFor={`audience-${option.id}`}
                                className="text-sm font-normal cursor-pointer"
                              >
                                {option.label}
                              </Label>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <Label className="text-sm font-medium mb-3 block">
                          Categories{" "}
                          <span className="text-gray-500 font-normal">
                            (Select all that apply)
                          </span>
                        </Label>

                        {formData.category.length > 0 && (
                          <div className="flex flex-wrap gap-2 mb-3">
                            {formData.category.map((categoryId) => {
                              const option = categoryOptions.find(
                                (opt) => opt.id === categoryId
                              );
                              return (
                                <Badge
                                  key={categoryId}
                                  variant="secondary"
                                  className="flex items-center gap-1"
                                >
                                  {option?.label}
                                </Badge>
                              );
                            })}
                          </div>
                        )}

                        <div className="grid md:grid-cols-2 gap-3 p-4 border rounded-lg bg-gray-50">
                          {categoryOptions.map((option) => (
                            <div
                              key={option.id}
                              className="flex items-center space-x-2"
                            >
                              <Checkbox
                                id={`category-${option.id}`}
                                checked={formData.category.includes(option.id)}
                                onCheckedChange={(checked) =>
                                  handleCheckboxChange(
                                    "category",
                                    option.id,
                                    checked as boolean
                                  )
                                }
                              />
                              <Label
                                htmlFor={`category-${option.id}`}
                                className="text-sm font-normal cursor-pointer"
                              >
                                {option.label}
                              </Label>
                            </div>
                          ))}
                        </div>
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
                        disabled={formData.targetAudience.length === 0}
                      >
                        <Send className="h-4 w-4 mr-2" />
                        Submit Request
                      </Button>
                    </div>
                  </form>
                </DialogContent>
              </Dialog>

              <p className="text-sm text-gray-500 mt-4">
                We review all requests and aim to respond within 48 hours
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
