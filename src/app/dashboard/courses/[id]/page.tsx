"use client";

import React, { useEffect } from "react";
import { useCourse } from "@/hooks";
import { PageLoader } from "@/components/ui";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Clock,
  Layout,
  Lock,
  Play,
  Share2,
  Trophy,
} from "lucide-react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useAssessment } from "@/hooks";

function AssessmentButton({
  label,
  onClick,
  size = "md",
}: {
  label: string;
  onClick: () => void;
  size?: "sm" | "md";
}) {
  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onClick();
      }}
      className={`bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition-colors ${
        size === "sm" ? "px-3 py-1 text-xs" : "px-4 py-2 text-sm"
      }`}
    >
      {label}
    </button>
  );
}

export default function CourseDetailsPage() {
  const { course, loading, getCourse } = useCourse();
  const { startAssessment } = useAssessment();
  const router = useRouter();
  const params = useParams();

  useEffect(() => {
    if (params?.id) {
       // Ensure params.id is treated as string
      const courseId = Array.isArray(params.id) ? params.id[0] : params.id;
      getCourse(courseId);
    }
  }, [params?.id]);

  if (loading) {
    return <PageLoader />;
  }

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <h2 className="text-xl font-bold text-slate-900">
            Course not found
          </h2>
          <Link
            href="/dashboard/courses"
            className="text-blue-600 hover:align-top mt-4 inline-block"
          >
            Back to Courses
          </Link>
        </div>
      </div>
    );
  }

  // Find the first uncompleted lesson to resume
  const currentModule = course.modules?.find((m) =>
    m.lessons.some((l) => !l.is_completed)
  );
  const currentLesson = currentModule?.lessons?.find(
    (l) => !l.is_completed
  );

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* --- Header --- */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-6 py-8">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Courses
          </button>

          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider rounded-full">
                  Course
                </span>
                {course.progress_percentage === 100 && (
                  <span className="px-3 py-1 bg-green-50 text-green-700 text-xs font-bold uppercase tracking-wider rounded-full flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Completed
                  </span>
                )}
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                {course.title}
              </h1>
              <p className="text-slate-500 text-lg leading-relaxed mb-6">
                Master the essentials of {course.title} with our comprehensive
                curriculum designed for beginners and intermediates.
              </p>

              <div className="mb-8 max-w-lg">
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-bold text-slate-700">
                    {course.progress_percentage}% Complete
                  </span>
                  <span className="text-slate-400">
                    {course.completed_lessons}/{course.total_lessons} Items
                  </span>
                </div>
                <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-600 rounded-full transition-all duration-500"
                    style={{ width: `${course.progress_percentage}%` }}
                  />
                </div>
              </div>

              <div className="flex items-center gap-6 text-sm text-slate-500">
                <div className="flex items-center gap-2">
                  <Layout className="w-4 h-4" />
                  <span>{course.modules?.length || 0} Modules</span>
                </div>
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4" />
                  <span>{course.total_lessons} Lessons</span>
                </div>
              </div>
            </div>


          </div>
        </div>
      </header>

      {/* --- Content --- */}
      <main className="max-w-5xl mx-auto px-6 py-12">
      

        <div className="space-y-6 mt-12">
          {course.modules?.map((module, index) => (
            <div
              key={module.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden"
            >
              {/* Module Header */}
              <div className="bg-slate-50/50 p-6 border-b border-slate-100 flex justify-between items-center">
                <div>
                  <h3 className="font-bold text-slate-900 text-lg">
                    Module {index + 1}: {module.title}
                  </h3>
                  <div className="flex items-center gap-3 mt-1 text-sm text-slate-500">
                    <span>{module.lessons.length} Lessons</span>
                    <span className="w-1 h-1 rounded-full bg-slate-300" />
                    <span>30 mins</span>
                  </div>
                </div>
                 {module.progress_percentage === 100 && (
                    <div className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3"/> Completed
                    </div>
                )}
              </div>

              {/* Lessons List */}
              <div className="divide-y divide-slate-100">
                {module.lessons.map((lesson) => (
                  <div key={lesson.id} className="block group">
                    <div
                      className={`p-4 hover:bg-slate-50 transition-colors flex items-center gap-4 ${
                        lesson.is_locked ? "pointer-events-none opacity-60" : ""
                      }`}
                    >
                      {/* Status Icon */}
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 
                        ${
                          lesson.is_completed
                            ? "bg-green-100 text-green-600"
                            : lesson.is_locked
                            ? "bg-slate-100 text-slate-400"
                            : "bg-blue-100 text-blue-600"
                        }`}
                      >
                        {lesson.is_completed ? (
                          <CheckCircle2 className="w-5 h-5" />
                        ) : lesson.is_locked ? (
                          <Lock className="w-4 h-4" />
                        ) : (
                          <Play className="w-4 h-4 fill-current" />
                        )}
                      </div>

                      <div className="flex-1">
                        <h4
                          className={`font-bold text-sm mb-0.5 ${
                            lesson.is_completed
                              ? "text-slate-500"
                              : "text-slate-900"
                          }`}
                        >
                          {lesson.title}
                        </h4>
                        <div className="flex items-center gap-2 text-xs text-slate-400">
                          <Clock className="w-3 h-3" /> 5 mins
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        {/* Start Lesson Assessment Button */}
                        {!lesson.is_locked && !lesson.is_completed && (
                          <AssessmentButton
                            label="Take Lesson"
                            onClick={() => startAssessment(lesson.id)}
                          />
                        )}

                        {lesson.is_completed ? (
                          <div className="px-3 py-1 bg-green-50 text-green-700 text-xs font-bold rounded-lg transition-opacity">
                            Completed
                          </div>
                        ) : lesson.is_locked ? (
                          <Lock className="w-4 h-4 text-slate-300" />
                        ) : null}
                      </div>
                    </div>

                    {/* Tasks List */}
                    {lesson.tasks && lesson.tasks.length > 0 && (
                      <div className="pl-16 pr-4 pb-4 space-y-2">
                        {lesson.tasks.map((task) => (
                          <div
                            key={task.id}
                            className="bg-slate-50 p-3 rounded-lg border border-slate-100 flex items-center justify-between group/task"
                          >
                            <div className="flex items-center gap-3">
                              <div
                                className={`w-2 h-2 rounded-full ${
                                  task.is_completed
                                    ? "bg-green-500"
                                    : "bg-slate-300"
                                }`}
                              />
                              <span
                                className={`text-sm ${
                                  task.is_completed
                                    ? "text-slate-400 line-through"
                                    : "text-slate-700"
                                }`}
                              >
                                {task.description}
                              </span>
                            </div>

                            {!task.is_completed && !lesson.is_locked && (
                              <AssessmentButton
                                label="Start Task"
                                size="sm"
                                onClick={() =>
                                  startAssessment(undefined, task.id)
                                }
                              />
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
