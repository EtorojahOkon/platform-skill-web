import React from "react";
import { Assessment } from "@/types/assessment";
import { Lesson, Task } from "@/types/course";

interface AssessmentHeaderProps {
  assessment: Assessment;
}

export function AssessmentHeader({ assessment }: AssessmentHeaderProps) {
  let title = "Proficiency Assessment";

  if (assessment.assessable_type === "lesson" && assessment.assessable) {
    const lesson = assessment.assessable as unknown as Lesson;
    title = lesson.title;
  }

  if (assessment.assessable_type === "task" && assessment.assessable) {
    const task = assessment.assessable as unknown as Task;
    title = task.description;
  }

  return (
    <div className="px-6 py-4 flex items-center justify-between ">
      <h1 className="text-xl font-bold text-slate-800">{title}</h1>
    </div>
  );
}
