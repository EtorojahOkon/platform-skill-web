import React from "react";
import { CustomPathResults } from "./CustomPathResults";
import { LessonResults } from "./LessonResults";
import { TaskResults } from "./TaskResults";
import { Assessment } from "@/types/assessment";

interface AssessmentResultsProps {
  assessment: Assessment;
  type: "platform" | "lesson" | "task";
}

export function AssessmentResults({ assessment, type }: AssessmentResultsProps) {
  switch (type) {
    case "lesson":
      return <LessonResults assessment={assessment} />;
    case "task":
      return <TaskResults assessment={assessment} />;
    case "platform":
    default:
      return <CustomPathResults assessment={assessment} />;
  }
}
