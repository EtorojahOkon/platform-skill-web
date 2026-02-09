export interface Course {
  id: string;
  title: string;
  total_lessons: number;
  completed_lessons: number;
  progress_percentage: number;
  modules: Module[];
}

export interface Module {
  id: string;
  title: string;
  total_lessons: number;
  completed_lessons: number;
  progress_percentage: number;
  lessons: Lesson[];
}

export interface Lesson {
  id: string;
  title: string;
  is_locked: boolean;
  is_completed: boolean;
  tasks: Task[];
}

export interface Task {
  id: string;
  lesson_id: string;
  description: string;
  is_completed: boolean;
}
