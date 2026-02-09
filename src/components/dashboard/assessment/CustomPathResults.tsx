import React, { useMemo } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Target,
  Lock,
  Play,
  Clock,
  Layout,
  BookOpen,
} from "lucide-react";
import { Assessment } from "@/types/assessment";

interface CustomPathResultsProps {
  assessment: Assessment;
}

export function CustomPathResults({ assessment }: CustomPathResultsProps) {
  // Get AI comments, split evenly between two cards
  const aiComments = assessment.ai_comments || [];
  const midPoint = Math.ceil(aiComments.length / 2);
  const strongPoints = aiComments.slice(0, midPoint);
  const focusAreas = aiComments.slice(midPoint);

  // Get proficiency level and calculate progress
  const proficiency = assessment.proficiency || "beginner";
  const proficiencyDisplay =
    proficiency.charAt(0).toUpperCase() + proficiency.slice(1);
  const proficiencyProgress = useMemo(() => {
    switch (proficiency.toLowerCase()) {
      case "beginner":
        return 20;
      case "intermediate":
        return 60;
      case "expert":
        return 90;
      default:
        return 20;
    }
  }, [proficiency]);

  const course =
    assessment.assessable && "course" in assessment.assessable
      ? assessment.assessable.course
      : null;

  return (
    <div className="max-w-4xl w-full animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-slate-900">
          Here is your evaluation result
        </h1>
        <p className="text-slate-600">
          Based on the assessment, we&apos;ve calculated your proficiency level.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-12">
        {/* Skill Card 1 */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-green-100 rounded-lg text-green-600">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900">Strong Points</h3>
          </div>
          <ul className="space-y-2 text-sm text-slate-600">
            {strongPoints.length > 0 ? (
              strongPoints.map((comment, index) => (
                <li key={index}>• {comment}</li>
              ))
            ) : (
              <li className="text-slate-400">No comments available</li>
            )}
          </ul>
        </div>

        {/* Skill Card 2 */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-orange-100 rounded-lg text-orange-600">
              <Target className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900">Focus Areas</h3>
          </div>
          <ul className="space-y-2 text-sm text-slate-600">
            {focusAreas.length > 0 ? (
              focusAreas.map((comment, index) => (
                <li key={index}>• {comment}</li>
              ))
            ) : (
              <li className="text-slate-400">No comments available</li>
            )}
          </ul>
        </div>

        {/* Proficiency Result */}
        <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-xl flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500 rounded-full blur-3xl opacity-20 translate-x-10 -translate-y-10"></div>
          <div>
            <p className="text-slate-400 text-sm font-bold uppercase mb-1">
              Recommended Level
            </p>
            <h3 className="text-3xl font-bold text-white">
              {proficiencyDisplay}
            </h3>
          </div>
          <div className="mt-6">
            <div className="flex justify-between text-xs text-slate-400 mb-2">
              <span>Beginner</span>
              <span>Expert</span>
            </div>
            <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-500"
                style={{ width: `${proficiencyProgress}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* --- Course Content --- */}
      {course && (
        <>
          <div className="flex items-center justify-between mb-6">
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

            <Link
              href={`/dashboard/courses/${course.id}`}
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-lg transition-colors"
            >
              <BookOpen className="w-4 h-4" />
              View Course
            </Link>
          </div>

          <div className="space-y-6">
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
                </div>

                {/* Lessons List */}
                <div className="divide-y divide-slate-100">
                  {module.lessons.map((lesson) => (
                    <div
                      key={lesson.id}
                      className={`block p-4 hover:bg-slate-50 transition-colors group ${
                        lesson.is_locked ? "pointer-events-none opacity-60" : ""
                      }`}
                    >
                      <div className="flex items-center gap-4">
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

                        {lesson.is_locked && (
                          <Lock className="w-4 h-4 text-slate-300" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center opacity-50 pb-20">
            <div className="w-0.5 h-16 bg-gradient-to-b from-slate-200 to-transparent mx-auto mb-4"></div>
            <p className="text-sm font-medium text-slate-400 uppercase tracking-widest">
              Plan adapts based on future performance
            </p>
          </div>
        </>
      )}
    </div>
  );
}
