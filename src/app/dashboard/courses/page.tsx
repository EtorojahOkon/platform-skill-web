"use client";

import React, { useEffect, useState } from "react";
import {
  Filter,
  Play,
  Award,
  CheckCircle2,
  MoreHorizontal,
  Layout,
  Table,
  Code2,
} from "lucide-react";
import Link from "next/link";
import { useCourse } from "@/hooks";
import { PageLoader } from "@/components/ui";
import { CourseFilter } from "@/components/dashboard/courses";

export default function MyCoursesPage() {
  const { courses, loading, getCourses } = useCourse();

  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");

  const filteredCourses = courses.filter((course) => {
    if (filter === "all") return true;
    if (filter === "active") return course.progress_percentage < 100;
    if (filter === "completed") return course.progress_percentage === 100;
    return true;
  });

  useEffect(() => {
    getCourses();
  }, []);

  if (loading) {
    return <PageLoader />;
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
      {/* --- Main Content --- */}
      <main className="flex-1 p-8">
        <div className="max-w-7xl mx-auto">
          <CourseFilter filter={filter} onFilterChange={setFilter} />

          {/* Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course) => (
              <Link
                href={`/dashboard/courses/${course.id}`}
                key={course.id}
                className="group bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl transition-all hover:-translate-y-1 flex flex-col"
              >
                {/* Card Header */}
                <div className="p-6 pb-4">
                  <div className="flex justify-between items-start mb-4">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center ${course.progress_percentage < 100 ? "bg-blue-50 text-blue-700" : "bg-green-50 text-green-700"}`}
                    >
                      {course.progress_percentage < 100 ? (
                        <Play className="w-6 h-6" />
                      ) : (
                        <CheckCircle2 className="w-6 h-6" />
                      )}
                    </div>
                    <button className="text-slate-400 hover:text-slate-600">
                      <MoreHorizontal className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="mb-2">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wide border border-slate-100 px-2 py-0.5 rounded-full">
                      Beginner
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 leading-tight mb-1">
                    {course.title}
                  </h3>
                  <p className="text-sm text-slate-500">Excel</p>
                </div>

                {/* Progress Area */}
                <div className="px-6 py-4 bg-slate-50 border-t border-b border-slate-100 flex-1">
                  {course.progress_percentage === 100 ? (
                    <div className="flex items-center gap-2 text-green-600 font-bold text-sm">
                      <CheckCircle2 className="w-5 h-5" /> Completed on Jan 24
                    </div>
                  ) : (
                    <>
                      <div className="flex justify-between text-xs font-medium text-slate-500 mb-2">
                        <span>{course.progress_percentage}% Complete</span>
                        <span>
                          {course.completed_lessons}/{course.total_lessons}{" "}
                          Lessons
                        </span>
                      </div>
                      <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${course.progress_percentage === 0 ? "bg-slate-300" : "bg-blue-600"}`}
                          style={{ width: `${course.progress_percentage}%` }}
                        ></div>
                      </div>
                      <div className="mt-4 flex items-start gap-2">
                        <div className="mt-1 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0 animate-pulse"></div>
                        <div>
                          <p className="text-xs text-slate-400 uppercase font-bold">
                            Up Next
                          </p>
                          <p className="text-sm font-medium text-slate-700 line-clamp-1">
                            {course.modules[0].lessons[0].title}
                          </p>
                        </div>
                      </div>
                    </>
                  )}
                </div>

                {/* Card Footer / Action */}
                <div className="p-4">
                  {course.progress_percentage === 100 ? (
                    <button className="w-full py-3 rounded-xl border border-slate-200 text-slate-700 font-bold text-sm hover:bg-slate-50 transition-colors flex items-center justify-center gap-2">
                      <Award className="w-4 h-4" /> Course Completed
                    </button>
                  ) : (
                    <button className="w-full py-3 rounded-xl bg-slate-900 text-white font-bold text-sm hover:bg-slate-800 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-slate-200">
                      Resume Learning <Play className="w-4 h-4 fill-current" />
                    </button>
                  )}
                </div>
              </Link>
            ))}
          </div>

          {/* Empty State (if filter returns nothing) */}
          {filteredCourses.length === 0 && (
            <div className="text-center py-24">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Filter className="w-8 h-8 text-slate-400" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                No courses found
              </h3>
              <p className="text-slate-500">
                Try changing your filter or search terms.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
