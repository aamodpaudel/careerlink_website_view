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
import { CheckCircle2, Circle } from "lucide-react";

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
  const [availableGoals, setAvailableGoals] = useState<string[]>([]);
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
            Let us know about your career journey
          </CardTitle>
          <CardDescription>
            We will use this information to tailor your experience.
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
                className=""
                value={preferences.careerStage || ""}
                onValueChange={(value) =>
                  updatePreferences("careerStage", value as CareerStage)
                }
              >
                {Object.entries(careerStagesAndGoals).map(
                  ([key, { label }]) => (
                    <div
                      key={key}
                      className={`flex items-center space-x-3 p-2 rounded-lg border-2 transition-all cursor-pointer ${
                        preferences.careerStage === key
                          ? "border-pink-500 bg-pink-50"
                          : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                      }`}
                      onClick={() =>
                        updatePreferences("careerStage", key as CareerStage)
                      }
                    >
                      <RadioGroupItem
                        value={key}
                        id={key}
                        className="sr-only"
                      />
                      {preferences.careerStage === key ? (
                        <CheckCircle2 className="h-5 w-5 text-pink-500 flex-shrink-0" />
                      ) : (
                        <Circle className="h-5 w-5 text-slate-300 flex-shrink-0" />
                      )}
                      <Label
                        htmlFor={key}
                        className="text-sm font-normal cursor-pointer flex-1"
                      >
                        {label}
                      </Label>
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
                    <div
                      key={goal}
                      className={`flex items-center space-x-3 p-2 rounded-lg border-2 transition-all cursor-pointer ${
                        isGoalSelected(goal)
                          ? "border-pink-500 bg-pink-50"
                          : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                      }`}
                      onClick={() => toggleGoal(goal)}
                    >
                      <Checkbox
                        id={`goal-${goal}`}
                        checked={isGoalSelected(goal)}
                        onCheckedChange={() => toggleGoal(goal)}
                        className={`h-5 w-5 border-slate-300 ${
                          isGoalSelected(goal)
                            ? "text-white border-pink-500 bg-pink-500 data-[state=checked]:bg-pink-500 data-[state=checked]:border-pink-500"
                            : ""
                        }`}
                      />
                      <Label
                        htmlFor={`goal-${goal}`}
                        className="text-sm font-normal cursor-pointer flex-1"
                      >
                        {goal}
                      </Label>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {step === 3 && (
            <div className="space-y-3">
              <h3 className="text-lg font-medium text-slate-800">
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
                className=""
              >
                <div
                  className={`flex items-center space-x-3 p-2 rounded-lg border-2 transition-all cursor-pointer ${
                    preferences.aiInterest === "high"
                      ? "border-pink-500 bg-pink-50"
                      : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                  }`}
                  onClick={() => updatePreferences("aiInterest", "high")}
                >
                  <RadioGroupItem value="high" id="high" className="sr-only" />
                  {preferences.aiInterest === "high" ? (
                    <CheckCircle2 className="h-5 w-5 text-pink-500 flex-shrink-0" />
                  ) : (
                    <Circle className="h-5 w-5 text-slate-300 flex-shrink-0" />
                  )}
                  <Label
                    htmlFor="high"
                    className="text-sm font-normal cursor-pointer flex-1"
                  >
                    I want to pursue an AI-focused career path
                  </Label>
                </div>
                <div
                  className={`flex items-center space-x-3 p-2 rounded-lg border-2 transition-all cursor-pointer ${
                    preferences.aiInterest === "low"
                      ? "border-pink-500 bg-pink-50"
                      : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                  }`}
                  onClick={() => updatePreferences("aiInterest", "low")}
                >
                  <RadioGroupItem value="low" id="low" className="sr-only" />
                  {preferences.aiInterest === "low" ? (
                    <CheckCircle2 className="h-5 w-5 text-pink-500 flex-shrink-0" />
                  ) : (
                    <Circle className="h-5 w-5 text-slate-300 flex-shrink-0" />
                  )}
                  <Label
                    htmlFor="low"
                    className="text-sm font-normal cursor-pointer flex-1"
                  >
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
