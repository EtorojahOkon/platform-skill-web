import { useState } from "react";
import { clientApi } from "@/lib/axios/client";
import { useCourseStore } from "@/store";
import toast from "react-hot-toast";
import { Course } from "@/types/course";

export default function useCourse() {
  const [loading, setLoading] = useState(false);
  const [course, setCourse] = useState<Course | null>(null);

  const { courses, setCourses } = useCourseStore();

  const getCourses = async () => {
    setLoading(true);

    try {
      const response = await clientApi.get("/api/courses");

      const { courses } = response.data.data;

      setCourses(courses);
    } catch {
      setCourses([]);
    } finally {
      setLoading(false);
    }
  };

  const getCourse = async (id: string) => {
    setLoading(true);
    try {
      const response = await clientApi.get(`/api/courses/${id}`);
      const { course } = response.data.data;
      setCourse(course);
    } catch {
      toast.error("Failed to get course");
      setCourse(null);
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    courses,
    getCourses,
    getCourse,
    course,
  };
}
