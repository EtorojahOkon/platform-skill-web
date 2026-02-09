import { Assessment } from "@/types/assessment";
import { Lesson, Task } from "@/types/course";

export const createSystemInstruction = (assessment: Assessment) => {
  if (assessment.assessable_type === "lesson" && assessment.assessable) {
    const lesson = assessment.assessable as unknown as Lesson;
    return `The user is currently taking a lesson titled: "${lesson.title}". Your goal is to tell them what to do in this lesson. Guide them if they are stuck, and verify their work visually. You are their teacher. Tell the user to stop screen sharing and end assessment when done.`;
  }

  if (assessment.assessable_type === "task" && assessment.assessable) {
    const task = assessment.assessable as unknown as Task;
    return `The user is performing a specific task: "${task.description}". Tell the user the task description first. Your goal is to evaluate their performance on this task. Watch their screen carefully. Give them feedback on their approach but do not tell them what to do. Tell the user to stop screen sharing and end assessment when done.`;
  }

  return `This is an initial skills assessment to calibrate their proficiency. Ask them to perform simple tasks on the platform whose screen they are sharing. Assess their proficiency based on speed and confidence but do not tell them yet. Tell the user to stop screen sharing and end the assessment when done.`;
};
