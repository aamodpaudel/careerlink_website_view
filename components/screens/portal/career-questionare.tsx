"use client";

import { useState, useEffect } from "react";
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
import { Checkbox } from "@/components/ui/checkbox";

export type CareerStage =
  | "high_school"
  | "college"
  | "early_career"
  | "mid_career"
  | "advanced_professional"
  | null;

export type UserPreferences = {
  careerStage: CareerStage;
  goals: string[];
  aiInterest: "high" | "low" | null;
};

interface CareerQuestionnaireProps {
  onComplete: (preferences: UserPreferences) => void;
}

const careerStagesAndGoals = {
  high_school: {
    label: "High School Student",
    goals: [
      "Interest exploration / career navigation",
      "College application process",
    ],
  },
  college: {
    label: "College Student",
    goals: ["Research collaboration", "Job readiness"],
  },
  early_career: {
    label: "Early Career Professional",
    goals: ["Career growth or change"],
  },
  mid_career: {
    label: "Mid Career Professional",
    goals: ["Leadership development"],
  },
  advanced_professional: {
    label: "Advanced Professional",
    goals: ["Executive leadership", "Giving back to society"],
  },
};

const universalGoals = [
  "Learn essential AI skills",
  "Innovation & entrepreneurship",
];

export default function CareerQuestionnaire({
  onComplete,
}: CareerQuestionnaireProps) {
  const [step, setStep] = useState(1);
  const [preferences, setPreferences] = useState<UserPreferences>({
    careerStage: null,
    goals: [],
    aiInterest: null,
  });

  // Available goals based on selected career stage
  const [availableGoals, setAvailableGoals] = useState<string[]>([]);

  // Update available goals when career stage changes
  useEffect(() => {
    if (preferences.careerStage) {
      const stageGoals =
        careerStagesAndGoals[preferences.careerStage]?.goals || [];
      setAvailableGoals([...stageGoals, ...universalGoals]);
    } else {
      setAvailableGoals([]);
    }
  }, [preferences.careerStage]);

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

  const updatePreferences = (key: keyof UserPreferences, value: UserPreferences[keyof UserPreferences]) => { 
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
            Let&apos;s personalize your experience based on your career journey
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
                  updatePreferences("careerStage", value as CareerStage)
                }
              >
                {Object.entries(careerStagesAndGoals).map(
                  ([key, { label }]) => (
                    <div
                      key={key}
                      className="flex items-center space-x-2 justify-start"
                    >
                      <RadioGroupItem value={key} id={key} />
                      <Label htmlFor={key}>{label}</Label>
                    </div>
                  )
                )}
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

              {preferences.careerStage && (
                <div className="space-y-3">
                  {availableGoals.map((goal) => (
                    <div key={goal} className="flex items-center space-x-2">
                      <Checkbox
                        id={`goal-${goal}`}
                        checked={isGoalSelected(goal)}
                        onCheckedChange={() => toggleGoal(goal)}
                        className="mt-1"
                      />
                      <div className="grid gap-1.5 leading-none">
                        <Label
                          htmlFor={`goal-${goal}`}
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                          {goal}
                        </Label>
                      </div>
                    </div>
                  ))}
                </div>
              )}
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
                    I want to pursue an AI-focused career path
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
