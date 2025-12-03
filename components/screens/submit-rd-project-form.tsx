"use client";

import { useState } from "react";
import type React from "react";
import {
  Send,
  ArrowLeft,
  Home,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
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
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { submitJobRequest } from "@/services/api/postService";

const projectDurationOptions = [
  { value: "1-3-months", label: "1-3 months" },
  { value: "3-6-months", label: "3-6 months" },
  { value: "6-12-months", label: "6-12 months" },
  { value: "12-plus-months", label: "12+ months" },
];

const budgetRangeOptions = [
  { value: "under-5k", label: "Under $5,000" },
  { value: "5k-10k", label: "$5,000 - $10,000" },
  { value: "10k-25k", label: "$10,000 - $25,000" },
  { value: "25k-50k", label: "$25,000 - $50,000" },
  { value: "50k-plus", label: "$50,000+" },
  { value: "not-sure", label: "Not sure yet" },
];

const teamSizeOptions = [
  { value: "1-2", label: "1-2 interns" },
  { value: "3-5", label: "3-5 interns" },
  { value: "6-10", label: "6-10 interns" },
  { value: "10-plus", label: "10+ interns" },
];

const organizationTypeOptions = [
  { value: "startup", label: "Startup" },
  { value: "small-business", label: "Small Business" },
  { value: "enterprise", label: "Enterprise" },
  { value: "nonprofit", label: "Non-profit" },
  { value: "academic", label: "Academic Institution" },
  { value: "individual", label: "Individual Entrepreneur" },
];

const startTimelineOptions = [
  { value: "immediate", label: "Immediately" },
  { value: "1-month", label: "Within 1 month" },
  { value: "2-3-months", label: "2-3 months" },
  { value: "flexible", label: "Flexible" },
];

export default function SubmitRDProjectForm() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    // Organization/Contact Information
    organizationName: "",
    contactName: "",
    email: "",
    phone: "",
    organizationType: "",
    website: "",

    // Project Details
    projectTitle: "",
    projectDescription: "",
    projectGoals: "",

    // Resource Requirements
    teamSize: "",
    duration: "",
    startTimeline: "",

    // Budget & Compensation
    budgetRange: "",
    compensationType: "",

    // Mentor & Support
    mentorName: "",
    mentorRole: "",
    mentorEmail: "",

    // Technical Requirements
    requiredSkills: "",
    preferredBackground: "",

    // Additional Information
    additionalNotes: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    // Required fields validation
    if (!formData.organizationName.trim())
      newErrors.organizationName = "Organization name is required";
    if (!formData.contactName.trim())
      newErrors.contactName = "Contact name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!formData.organizationType)
      newErrors.organizationType = "Organization type is required";
    if (!formData.projectTitle.trim())
      newErrors.projectTitle = "Project title is required";
    if (!formData.projectDescription.trim())
      newErrors.projectDescription = "Project description is required";
    if (!formData.teamSize) newErrors.teamSize = "Team size is required";
    if (!formData.duration) newErrors.duration = "Project duration is required";
    if (!formData.startTimeline)
      newErrors.startTimeline = "Start timeline is required";
    if (!formData.budgetRange)
      newErrors.budgetRange = "Budget range is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsSubmitting(true);

    try {
      await submitJobRequest({
        organization_name: formData.organizationName,
        contact_name: formData.contactName,
        email: formData.email,
        phone: formData.phone,
        organization_type: formData.organizationType,
        website: formData.website,
        project_title: formData.projectTitle,
        project_description: formData.projectDescription,
        project_goals: formData.projectGoals,
        team_size: formData.teamSize,
        duration: formData.duration,
        start_timeline: formData.startTimeline,
        budget_range: formData.budgetRange,
        compensation_type: formData.compensationType,
        mentor_name: formData.mentorName,
        mentor_role: formData.mentorRole,
        mentor_email: formData.mentorEmail,
        required_skills: formData.requiredSkills,
        preferred_background: formData.preferredBackground,
        additional_notes: formData.additionalNotes,
      });

      setIsSubmitted(true);
      toast.success("Project submitted successfully!");

      // Reset form
      setFormData({
        organizationName: "",
        contactName: "",
        email: "",
        phone: "",
        organizationType: "",
        website: "",
        projectTitle: "",
        projectDescription: "",
        projectGoals: "",
        teamSize: "",
        duration: "",
        startTimeline: "",
        budgetRange: "",
        compensationType: "",
        mentorName: "",
        mentorRole: "",
        mentorEmail: "",
        requiredSkills: "",
        preferredBackground: "",
        additionalNotes: "",
      });
    } catch (error) {
      console.error("Error submitting project:", error);
      toast.error("Failed to submit project. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-blue-50 flex items-center justify-center p-4">
        <Card className="max-w-2xl w-full">
          <CardContent className="pt-12 pb-8 text-center">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle2 className="w-12 h-12 text-green-600" />
              </div>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Project Submitted Successfully!
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Thank you for submitting your R&D project. Our team will review
              your submission and get back to you within 2-3 business days.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => setIsSubmitted(false)}
                className="bg-pink-600 hover:bg-pink-700"
              >
                Submit Another Project
              </Button>
              <Button
                onClick={() => router.push("/")}
                variant="outline"
                className="border-pink-600 text-pink-600 hover:bg-pink-50"
              >
                <Home className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <div className="border-b border-gray-200 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
          <div>
            <h1 className="text-4xl font-bold mb-4 text-gray-900">
              Submit Your R&D Project
            </h1>
            <p className="text-lg text-gray-600">
              Looking for talented interns to help with your AI R&D project?
              Fill out this form and we&apos;ll connect you with skilled
              candidates.
            </p>
          </div>
        </div>
      </div>

      {/* Form Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Organization Information */}
          <Card>
            <CardHeader>
              <CardTitle>
                Organization Information
              </CardTitle>
              <CardDescription>
                Tell us about your organization and primary contact
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="organizationName">
                    Organization Name <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="organizationName"
                    name="organizationName"
                    value={formData.organizationName}
                    onChange={handleInputChange}
                    placeholder="e.g., TechCorp Inc."
                    className={cn(errors.organizationName && "border-red-500")}
                  />
                  {errors.organizationName && (
                    <p className="text-sm text-red-500">
                      {errors.organizationName}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="organizationType">
                    Organization Type <span className="text-red-500">*</span>
                  </Label>
                  <Select
                    value={formData.organizationType}
                    onValueChange={(value) =>
                      handleSelectChange("organizationType", value)
                    }
                  >
                    <SelectTrigger
                      className={cn(
                        "w-full",
                        errors.organizationType && "border-red-500"
                      )}
                    >
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      {organizationTypeOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.organizationType && (
                    <p className="text-sm text-red-500">
                      {errors.organizationType}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="contactName">
                    Contact Name <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="contactName"
                    name="contactName"
                    value={formData.contactName}
                    onChange={handleInputChange}
                    placeholder="Your full name"
                    className={cn(errors.contactName && "border-red-500")}
                  />
                  {errors.contactName && (
                    <p className="text-sm text-red-500">{errors.contactName}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">
                    Email Address <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="john@example.com"
                    className={cn(errors.email && "border-red-500")}
                  />
                  {errors.email && (
                    <p className="text-sm text-red-500">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+1 (555) 123-4567"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="website">Website</Label>
                  <Input
                    id="website"
                    name="website"
                    type="url"
                    value={formData.website}
                    onChange={handleInputChange}
                    placeholder="https://example.com"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Project Details */}
          <Card>
            <CardHeader>
              <CardTitle>
                Project Details
              </CardTitle>
              <CardDescription>
                Describe your R&D project and its objectives
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="projectTitle">
                  Project Title <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="projectTitle"
                  name="projectTitle"
                  value={formData.projectTitle}
                  onChange={handleInputChange}
                  placeholder="e.g., AI-Powered Customer Service Platform"
                  className={cn(errors.projectTitle && "border-red-500")}
                />
                {errors.projectTitle && (
                  <p className="text-sm text-red-500">{errors.projectTitle}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="projectDescription">
                  Project Description <span className="text-red-500">*</span>
                </Label>
                <Textarea
                  id="projectDescription"
                  name="projectDescription"
                  value={formData.projectDescription}
                  onChange={handleInputChange}
                  placeholder="Provide a detailed description of your project, the problem it solves, and the approach you're taking..."
                  rows={6}
                  className={cn(errors.projectDescription && "border-red-500")}
                />
                {errors.projectDescription && (
                  <p className="text-sm text-red-500">
                    {errors.projectDescription}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="projectGoals">
                  Project Goals & Expected Outcomes
                </Label>
                <Textarea
                  id="projectGoals"
                  name="projectGoals"
                  value={formData.projectGoals}
                  onChange={handleInputChange}
                  placeholder="What are the key goals and deliverables for this project?"
                  rows={4}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="requiredSkills">
                  Required Skills & Technologies
                </Label>
                <Textarea
                  id="requiredSkills"
                  name="requiredSkills"
                  value={formData.requiredSkills}
                  onChange={handleInputChange}
                  placeholder="e.g., Python, Machine Learning, TensorFlow, Natural Language Processing..."
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="preferredBackground">
                  Preferred Educational Background
                </Label>
                <Input
                  id="preferredBackground"
                  name="preferredBackground"
                  value={formData.preferredBackground}
                  onChange={handleInputChange}
                  placeholder="e.g., Computer Science, Data Science, Engineering"
                />
              </div>
            </CardContent>
          </Card>

          {/* Resource Requirements */}
          <Card>
            <CardHeader>
              <CardTitle>
                Resource Requirements
              </CardTitle>
              <CardDescription>
                Specify the timeline and team size needed
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="teamSize">
                    Team Size Needed <span className="text-red-500">*</span>
                  </Label>
                  <Select
                    value={formData.teamSize}
                    onValueChange={(value) =>
                      handleSelectChange("teamSize", value)
                    }
                  >
                    <SelectTrigger
                      className={cn("w-full", errors.teamSize && "border-red-500")}
                    >
                      <SelectValue placeholder="Select team size" />
                    </SelectTrigger>
                    <SelectContent>
                      {teamSizeOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.teamSize && (
                    <p className="text-sm text-red-500">{errors.teamSize}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="duration">
                    Project Duration <span className="text-red-500">*</span>
                  </Label>
                  <Select
                    value={formData.duration}
                    onValueChange={(value) =>
                      handleSelectChange("duration", value)
                    }
                  >
                    <SelectTrigger
                      className={cn("w-full", errors.duration && "border-red-500")}
                    >
                      <SelectValue placeholder="Select duration" />
                    </SelectTrigger>
                    <SelectContent>
                      {projectDurationOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.duration && (
                    <p className="text-sm text-red-500">{errors.duration}</p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="startTimeline">
                  When do you want to start?{" "}
                  <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.startTimeline}
                  onValueChange={(value) =>
                    handleSelectChange("startTimeline", value)
                  }
                >
                  <SelectTrigger
                    className={cn("w-full", errors.startTimeline && "border-red-500")}
                  >
                    <SelectValue placeholder="Select timeline" />
                  </SelectTrigger>
                  <SelectContent>
                    {startTimelineOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.startTimeline && (
                  <p className="text-sm text-red-500">{errors.startTimeline}</p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Budget & Compensation */}
          <Card>
            <CardHeader>
              <CardTitle>
                Budget & Compensation
              </CardTitle>
              <CardDescription>
                Provide budget information for this project
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="budgetRange">
                    Approximate Budget Range{" "}
                    <span className="text-red-500">*</span>
                  </Label>
                  <Select
                    value={formData.budgetRange}
                    onValueChange={(value) =>
                      handleSelectChange("budgetRange", value)
                    }
                  >
                    <SelectTrigger
                      className={cn("w-full", errors.budgetRange && "border-red-500")}
                    >
                      <SelectValue placeholder="Select budget range" />
                    </SelectTrigger>
                    <SelectContent>
                      {budgetRangeOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.budgetRange && (
                    <p className="text-sm text-red-500">{errors.budgetRange}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="compensationType">Compensation Type</Label>
                  <Input
                    id="compensationType"
                    name="compensationType"
                    value={formData.compensationType}
                    onChange={handleInputChange}
                    placeholder="e.g., Paid internship, Stipend, Academic credit"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Mentor Information */}
          <Card>
            <CardHeader>
              <CardTitle>
                Mentor Information
              </CardTitle>
              <CardDescription>
                Who will be mentoring and guiding the interns?
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="mentorName">Mentor Name</Label>
                  <Input
                    id="mentorName"
                    name="mentorName"
                    value={formData.mentorName}
                    onChange={handleInputChange}
                    placeholder="Jane Smith"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="mentorRole">Mentor Role/Title</Label>
                  <Input
                    id="mentorRole"
                    name="mentorRole"
                    value={formData.mentorRole}
                    onChange={handleInputChange}
                    placeholder="e.g., Lead AI Researcher"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="mentorEmail">Mentor Email</Label>
                <Input
                  id="mentorEmail"
                  name="mentorEmail"
                  type="email"
                  value={formData.mentorEmail}
                  onChange={handleInputChange}
                  placeholder="mentor@example.com"
                />
              </div>
            </CardContent>
          </Card>

          {/* Additional Information */}
          <Card>
            <CardHeader>
              <CardTitle>Additional Information</CardTitle>
              <CardDescription>
                Any other details you&apos;d like to share about your project
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Label htmlFor="additionalNotes">Additional Notes</Label>
                <Textarea
                  id="additionalNotes"
                  name="additionalNotes"
                  value={formData.additionalNotes}
                  onChange={handleInputChange}
                  placeholder="Any other information that might be helpful..."
                  rows={4}
                />
              </div>
            </CardContent>
          </Card>

          {
            /* Submit Button */
            <div className="flex flex-col sm:flex-row gap-4 justify-end">
              <Button
                type="button"
                variant="outline"
                onClick={() => router.back()}
                className="border-gray-300"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="bg-pink-600 hover:bg-pink-700 text-white"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    Submit Project
                  </>
                )}
              </Button>
            </div>
          }
        </form>
      </div>
    </div>
  );
}
