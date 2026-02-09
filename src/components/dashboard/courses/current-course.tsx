import { useAssessment } from "@/hooks";
import { Course } from "@/types/course";
import { ArrowRight } from "lucide-react";

import { Code2, LayoutDashboard } from "lucide-react";

import { MoreVertical, Play, Table } from "lucide-react";
import Link from "next/link";

export default function CurrentCourse({ course }: { course: Course }) {
  const { startAssessment } = useAssessment();

  // Find the first uncompleted lesson to resume
  const currentModule = course.modules?.find((m) =>
    m.lessons.some((l) => !l.is_completed)
  );
  const currentLesson = currentModule?.lessons?.find((l) => !l.is_completed);

  return (
    <div className="lg:col-span-2 space-y-6">
      <h3 className="text-lg font-bold text-slate-900">Continue Learning</h3>

      {/* Hero Active Course Card */}
      <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
        {/* Background Pattern */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-green-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-50"></div>

        <div className="relative z-10">
          <div className="flex justify-between items-start mb-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center text-green-700">
                <Table className="w-7 h-7" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h2 className="text-xl font-bold text-slate-900">
                    {course.title}
                  </h2>
                  <span className="px-2 py-0.5 bg-green-100 text-green-700 text-[10px] font-bold uppercase tracking-wider rounded-full">
                    In Progress
                  </span>
                </div>
                <p className="text-slate-500 text-sm">
                  Next Lesson:{" "}
                  <strong>
                    {currentLesson?.title || "No upcoming lessons"}
                  </strong>
                </p>
              </div>
            </div>
            <button className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-slate-100 text-slate-400">
              <MoreVertical className="w-5 h-5" />
            </button>
          </div>

          {/* Progress */}
          <div className="mb-6">
            <div className="flex justify-between text-sm mb-2">
              <span className="font-semibold text-slate-700">
                {course.progress_percentage}% Completed
              </span>
              <span className="text-slate-400">
                {course.completed_lessons}/{course.total_lessons} Lessons
              </span>
            </div>
            <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-green-500 rounded-full"
                style={{ width: `${course.progress_percentage}%` }}
              ></div>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => currentLesson && startAssessment(currentLesson.id)}
              disabled={!currentLesson}
              className="flex-1 bg-slate-900 text-white py-3 rounded-xl font-bold hover:bg-slate-800 transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Play className="w-4 h-4 fill-current" /> Resume Lesson
            </button>
            <Link
              href={`/dashboard/courses/${course.id}`}
              className="px-6 py-3 rounded-xl border border-slate-200 font-bold text-slate-700 hover:bg-slate-50 transition-colors"
            >
              View Course
            </Link>
          </div>
        </div>
      </div>

      {/* Upcoming/Queue */}
      <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
          <h4 className="font-bold text-slate-800">Up Next in Queue</h4>
        </div>
        <div className="divide-y divide-slate-100">
          {course.modules?.slice(0, 2).map((module, i) => (
            <div
              key={module.id}
              className="p-4 flex items-center gap-4 hover:bg-slate-50 transition-colors cursor-pointer group"
            >
              <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-blue-100 group-hover:text-blue-600 transition-colors">
                {i === 0 ? (
                  <LayoutDashboard className="w-5 h-5" />
                ) : (
                  <Code2 className="w-5 h-5" />
                )}
              </div>
              <div className="flex-1">
                <h5 className="font-bold text-slate-900 text-sm">
                  {module.title}
                </h5>
                <p className="text-xs text-slate-500">Estimated: 15 mins</p>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-blue-600" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
