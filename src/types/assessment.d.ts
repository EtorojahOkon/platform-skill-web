import { Course, Lesson, Task } from "./course";

export interface Assessment {
  id: string;
  status: string; //  pending, processing, completed
  assessable_type: string;
  assessable_id: string | null;
  proficiency: string | null;
  rating: number | null;
  ai_comments: string[] | null;
  assessable: Platform | Lesson | Task | null;
  created_at: string;
}

export interface Platform {
  id: string;
  name: string;
  proficiency: string;
  course: Course | null;
  lesson: Lesson | null;
  task: Task | null;
  created_at: string;
}
