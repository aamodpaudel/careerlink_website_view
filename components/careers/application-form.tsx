"use client";

import { useState } from "react";
import { Job } from "@/types/jobs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Card } from "@/components/ui/card";

interface ApplicationFormProps {
  job: Job;
}

interface FormDataType {
  [key: string]: string | string[] | File;
}

export default function ApplicationForm({ job }: ApplicationFormProps) {
  const [formData, setFormData] = useState<FormDataType>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  const handleInputChange = (
    questionId: string,
    value: string | string[] | File
  ) => {
    setFormData((prev) => ({
      ...prev,
      [questionId]: value,
    }));
  };

  const handleFileChange = (
    questionId: string,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (e.target.files && e.target.files[0]) {
      handleInputChange(questionId, e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: "" });

    // Validate required fields
    const missingFields = job.extra_info.questions
      .filter((q) => q.required && !formData[q.id])
      .map((q) => q.label);

    if (missingFields.length > 0) {
      setSubmitStatus({
        type: "error",
        message: `Please fill in all required fields: ${missingFields.join(", ")}`,
      });
      setIsSubmitting(false);
      return;
    }

    try {
      // TODO: Implement actual API submission
      // For now, we'll simulate a successful submission
      await new Promise((resolve) => setTimeout(resolve, 2000));

      setSubmitStatus({
        type: "success",
        message:
          "Application submitted successfully! We'll review your application and get back to you soon.",
      });
      setFormData({});
    } catch {
      setSubmitStatus({
        type: "error",
        message:
          "Failed to submit application. Please try again or contact support.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderQuestion = (question: Job["extra_info"]["questions"][0]) => {
    switch (question.type) {
      case "text":
        return (
          <div key={question.id} className="space-y-2">
            <Label htmlFor={question.id}>
              {question.label}
              {question.required && <span className="text-red-500 ml-1">*</span>}
            </Label>
            <Input
              id={question.id}
              type="text"
              value={(formData[question.id] as string) || ""}
              onChange={(e) => handleInputChange(question.id, e.target.value)}
              required={question.required}
              className="w-full"
            />
          </div>
        );

      case "textarea":
        return (
          <div key={question.id} className="space-y-2">
            <Label htmlFor={question.id}>
              {question.label}
              {question.required && <span className="text-red-500 ml-1">*</span>}
            </Label>
            <Textarea
              id={question.id}
              value={(formData[question.id] as string) || ""}
              onChange={(e) => handleInputChange(question.id, e.target.value)}
              required={question.required}
              rows={4}
              className="w-full"
            />
          </div>
        );

      case "file":
        return (
          <div key={question.id} className="space-y-2">
            <Label htmlFor={question.id}>
              {question.label}
              {question.required && <span className="text-red-500 ml-1">*</span>}
            </Label>
            <Input
              id={question.id}
              type="file"
              onChange={(e) => handleFileChange(question.id, e)}
              required={question.required}
              accept=".pdf,.doc,.docx"
              className="w-full"
            />
            <p className="text-xs text-gray-500">
              Accepted formats: PDF, DOC, DOCX (Max 5MB)
            </p>
          </div>
        );

      case "radio":
        return (
          <div key={question.id} className="space-y-2">
            <Label>
              {question.label}
              {question.required && <span className="text-red-500 ml-1">*</span>}
            </Label>
            <RadioGroup
              value={(formData[question.id] as string) || ""}
              onValueChange={(value) => handleInputChange(question.id, value)}
            >
              {question.options.map((option: string, index: number) => (
                <div key={index} className="flex items-center space-x-2">
                  <RadioGroupItem value={option} id={`${question.id}-${index}`} />
                  <Label htmlFor={`${question.id}-${index}`}>{option}</Label>
                </div>
              ))}
            </RadioGroup>
          </div>
        );

      case "checkbox":
        return (
          <div key={question.id} className="space-y-2">
            <Label>
              {question.label}
              {question.required && <span className="text-red-500 ml-1">*</span>}
            </Label>
            <div className="space-y-2">
              {question.options.map((option: string, index: number) => {
                const currentValue = formData[question.id];
                const checkedArray = Array.isArray(currentValue) ? currentValue : [];
                
                return (
                  <div key={index} className="flex items-center space-x-2">
                    <Checkbox
                      id={`${question.id}-${index}`}
                      checked={checkedArray.includes(option)}
                      onCheckedChange={(checked) => {
                        const current = Array.isArray(formData[question.id]) 
                          ? (formData[question.id] as string[]) 
                          : [];
                        const updated = checked
                          ? [...current, option]
                          : current.filter((o: string) => o !== option);
                        handleInputChange(question.id, updated);
                      }}
                    />
                    <Label htmlFor={`${question.id}-${index}`}>{option}</Label>
                  </div>
                );
              })}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Personal Information */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-900">
          Personal Information
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="firstName">
              First Name<span className="text-red-500 ml-1">*</span>
            </Label>
            <Input
              id="firstName"
              type="text"
              value={(formData.firstName as string) || ""}
              onChange={(e) => handleInputChange("firstName", e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="lastName">
              Last Name<span className="text-red-500 ml-1">*</span>
            </Label>
            <Input
              id="lastName"
              type="text"
              value={(formData.lastName as string) || ""}
              onChange={(e) => handleInputChange("lastName", e.target.value)}
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">
            Email<span className="text-red-500 ml-1">*</span>
          </Label>
          <Input
            id="email"
            type="email"
            value={(formData.email as string) || ""}
            onChange={(e) => handleInputChange("email", e.target.value)}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone">Phone Number</Label>
          <Input
            id="phone"
            type="tel"
            value={(formData.phone as string) || ""}
            onChange={(e) => handleInputChange("phone", e.target.value)}
          />
        </div>
      </div>

      {/* Job-Specific Questions */}
      {job.extra_info.questions && job.extra_info.questions.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">
            Application Questions
          </h3>
          {job.extra_info.questions.map((question) =>
            renderQuestion(question)
          )}
        </div>
      )}

      {/* Submit Status */}
      {submitStatus.type && (
        <Card
          className={`p-4 ${
            submitStatus.type === "success"
              ? "bg-green-50 border-green-200"
              : "bg-red-50 border-red-200"
          }`}
        >
          <p
            className={`text-sm font-medium ${
              submitStatus.type === "success"
                ? "text-green-800"
                : "text-red-800"
            }`}
          >
            {submitStatus.message}
          </p>
        </Card>
      )}

      {/* Submit Button */}
      <div className="pt-4">
        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full md:w-auto bg-pink-600 hover:bg-pink-700 text-white px-8 py-3"
        >
          {isSubmitting ? "Submitting..." : "Submit Application"}
        </Button>
      </div>
    </form>
  );
}
