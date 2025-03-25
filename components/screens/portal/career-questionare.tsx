"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export type UserPreferences = {
  careerStage: "student" | "entry" | "mid" | "senior" | "executive" | null;
  goals: string[];
  aiInterest: "high" | "medium" | "low" | null;
};

interface CareerQuestionnaireProps {
  onComplete: (preferences: UserPreferences) => void;
}

export default function CareerQuestionnaire({
  onComplete,
}: CareerQuestionnaireProps) {
  const [step, setStep] = useState(1);
  const [preferences, setPreferences] = useState<UserPreferences>({
    careerStage: null,
    goals: [],
    aiInterest: null,
  });

  const totalSteps = 3;
  const progress = (step / totalSteps) * 100;

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      onComplete(preferences);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const updatePreferences = (key: keyof UserPreferences, value: any) => {
    setPreferences((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const toggleGoal = (goal: string) => {
    setPreferences((prev) => {
      const currentGoals = [...prev.goals];
      if (currentGoals.includes(goal)) {
        return {
          ...prev,
          goals: currentGoals.filter((g) => g !== goal),
        };
      } else {
        return {
          ...prev,
          goals: [...currentGoals, goal],
        };
      }
    });
  };

  const isGoalSelected = (goal: string) => preferences.goals.includes(goal);

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-md mx-auto">
        <CardHeader>
          <CardTitle className="text-2xl font-bold">
            Welcome to CareerLink
          </CardTitle>
          <CardDescription>
            Let's personalize your experience based on your career journey
          </CardDescription>
          <Progress value={progress} className="h-2 mt-2" />
        </CardHeader>
        <CardContent>
          {step === 1 && (
            <div className="space-y-4">
              <h3 className="text-lg font-medium">
                What stage are you in your career?
              </h3>
              <RadioGroup
                value={preferences.careerStage || ""}
                onValueChange={(value) =>
                  updatePreferences(
                    "careerStage",
                    value as UserPreferences["careerStage"]
                  )
                }
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="student" id="student" />
                  <Label htmlFor="student">Student/Recent Graduate</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="entry" id="entry" />
                  <Label htmlFor="entry">
                    Entry-Level Professional (0-2 years)
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="mid" id="mid" />
                  <Label htmlFor="mid">
                    Mid-Career Professional (3-7 years)
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="senior" id="senior" />
                  <Label htmlFor="senior">Senior Professional (8+ years)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="executive" id="executive" />
                  <Label htmlFor="executive">Executive/Leadership</Label>
                </div>
              </RadioGroup>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <h3 className="text-lg font-medium">
                What are your primary career goals?
              </h3>
              <p className="text-sm text-slate-500 mb-3">
                Select all that apply
              </p>

              <div className="grid grid-cols-1 gap-2">
                {[
                  "Finding a new job",
                  "Advancing in current role",
                  "Developing new skills",
                  "Career transition",
                  "Networking",
                  "Starting a business",
                ].map((goal) => (
                  <Button
                    key={goal}
                    type="button"
                    variant={isGoalSelected(goal) ? "default" : "outline"}
                    className={`justify-start h-auto py-3 px-4 ${
                      isGoalSelected(goal)
                        ? "bg-pink-600 hover:bg-pink-700"
                        : ""
                    }`}
                    onClick={() => toggleGoal(goal)}
                  >
                    {goal}
                  </Button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <h3 className="text-lg font-medium">
                How interested are you in AI and related technologies for your
                career?
              </h3>
              <RadioGroup
                value={preferences.aiInterest || ""}
                onValueChange={(value) =>
                  updatePreferences(
                    "aiInterest",
                    value as UserPreferences["aiInterest"]
                  )
                }
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="high" id="high" />
                  <Label htmlFor="high">
                    Very interested - I want to pursue an AI-focused career path
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="medium" id="medium" />
                  <Label htmlFor="medium">
                    Somewhat interested - I'd like to incorporate AI skills into
                    my career
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="low" id="low" />
                  <Label htmlFor="low">
                    Not particularly interested in AI for my career path
                  </Label>
                </div>
              </RadioGroup>
            </div>
          )}
        </CardContent>
        <CardFooter className="flex justify-between">
          {step > 1 ? (
            <Button variant="outline" onClick={handleBack}>
              Back
            </Button>
          ) : (
            <div></div>
          )}
          <Button
            onClick={handleNext}
            disabled={
              (step === 1 && !preferences.careerStage) ||
              (step === 2 && preferences.goals.length === 0) ||
              (step === 3 && !preferences.aiInterest)
            }
            className="bg-pink-600 hover:bg-pink-700"
          >
            {step === totalSteps ? "Complete" : "Next"}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
