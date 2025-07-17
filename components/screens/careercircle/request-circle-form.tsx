"use client";

import { useState } from "react";
import type React from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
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
import { requestCircle } from "@/services/api/postService";
import { toast } from "sonner";

interface RequestCircleFormProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

const urgencyOptions = [
  { value: "low", label: "Low - Can wait a few weeks" },
  { value: "medium", label: "Medium - Within 1-2 weeks" },
  { value: "high", label: "High - ASAP" },
];

export default function RequestCircleForm({
  isOpen,
  onOpenChange,
}: RequestCircleFormProps) {
  const [formData, setFormData] = useState({
    email: "",
    whoAreYou: "",
    whatIsNeeded: "",
    urgency: "",
    purpose: "",
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onOpenChange(false);

    requestCircle({
      email: formData.email,
      who_are_you: formData.whoAreYou,
      what_is_needed: formData.whatIsNeeded,
      urgency: formData.urgency,
      purpose: formData.purpose,
    })
      .then(() => {
        toast.success(
          "Your request has been submitted successfully! We'll review it and get back to you soon."
        );
      })
      .catch(() => {
        toast.error("Failed to submit your request. Please try again later.");
      });

    // Reset form
    setFormData({
      email: "",
      whoAreYou: "",
      whatIsNeeded: "",
      urgency: "",
      purpose: "",
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-gray-900">
            Request a New Circle
          </DialogTitle>
          <DialogDescription className="text-gray-600">
            Help us understand what kind of circle you'd like to see. We'll
            review your request and get back to you soon.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 mt-6">
          <div className="grid gap-6">
            <div>
              <Label htmlFor="email" className="text-sm font-medium">
                Your Work Email Address *
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="your.email@example.com"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                required
              />
            </div>

            <div>
              <Label htmlFor="whoAreYou" className="text-sm font-medium">
                Please briefly describe your role or background *
              </Label>
              <Input
                id="whoAreYou"
                placeholder="e.g., Software Engineer, Student, Marketing Manager"
                value={formData.whoAreYou}
                onChange={(e) => handleInputChange("whoAreYou", e.target.value)}
                required
              />
            </div>

            <div>
              <Label htmlFor="whatIsNeeded" className="text-sm font-medium">
                What type of circle or community are you requesting? *
              </Label>
              <Textarea
                id="whatIsNeeded"
                placeholder="Describe what kind of circle or community you're looking for..."
                value={formData.whatIsNeeded}
                onChange={(e) =>
                  handleInputChange("whatIsNeeded", e.target.value)
                }
                rows={4}
                required
              />
            </div>

            <div>
              <Label htmlFor="urgency" className="text-sm font-medium">
                How urgent is this request? *
              </Label>
              <Select
                value={formData.urgency}
                onValueChange={(value) => handleInputChange("urgency", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select urgency level" />
                </SelectTrigger>
                <SelectContent>
                  {urgencyOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="purpose" className="text-sm font-medium">
                What is the intended purpose or goal of this circle? *
              </Label>
              <Textarea
                id="purpose"
                placeholder="Explain the purpose and goals of this circle..."
                value={formData.purpose}
                onChange={(e) => handleInputChange("purpose", e.target.value)}
                rows={3}
                required
              />
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-pink-600 hover:bg-pink-700"
              disabled={
                !formData.email ||
                !formData.whoAreYou ||
                !formData.whatIsNeeded ||
                !formData.urgency ||
                !formData.purpose
              }
            >
              <Send className="h-4 w-4 mr-2" />
              Submit Request
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
