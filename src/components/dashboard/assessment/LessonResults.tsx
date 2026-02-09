import React from "react";
import { CheckCircle2, Target, ArrowRight, RefreshCw, Star, PlayCircle, Loader2, ArrowLeft } from "lucide-react";
import { Assessment } from "@/types/assessment";
import { Lesson, Task } from "@/types/course";
import useAssessment from "@/hooks/useAssessment";
import { useRouter } from "next/navigation";

interface LessonResultsProps {
  assessment: Assessment;
}

export function LessonResults({ assessment }: LessonResultsProps) {
  const { startAssessment, loading: assessmentLoading } = useAssessment();
  const lesson = assessment.assessable_type === "lesson" ? (assessment.assessable as Lesson) : null;
  const tasks = lesson?.tasks || [];
  const router = useRouter();

  const score = (assessment.rating || 0) * 20;

  const handleTryTask = (taskId: string) => {
    if (lesson?.id) {
       startAssessment(undefined, taskId);
    }
  };

  return (
    <div className="max-w-4xl w-full animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-slate-900">
          Lesson Complete!
        </h1>
        <p className="text-slate-600 mt-2">
          {lesson?.title || "Here's how you performed on this lesson."}
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        {/* Performance Overview */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-yellow-100 rounded-lg text-yellow-600">
              <Star className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900">Score: {score}/100</h3>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-4 mb-3">
            <div 
              className="bg-yellow-400 h-4 rounded-full transition-all duration-1000" 
              style={{ width: `${score}%` }}
            ></div>
          </div>
          <p className="text-slate-600 text-sm">
            {score >= 80 ? "Great job! You've mastered the core concepts." : 
             score >= 60 ? "Good effort! Keep practicing to improve further." :
             "Keep going! There's room for improvement."}
          </p>
        </div>

        {/* AI Comments / Key Takeaways */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h4 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
             <Target className="w-5 h-5 text-blue-500" />
             AI Feedback
          </h4>
          <ul className="space-y-3 text-sm text-slate-600">
            {assessment.ai_comments && assessment.ai_comments.length > 0 ? (
              assessment.ai_comments.map((comment, index) => (
                <li key={index} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                  <span>{comment}</span>
                </li>
              ))
            ) : (
              <li className="text-slate-400 italic">No specific feedback provided.</li>
            )}
          </ul>
        </div>
      </div>

      {/* Tasks Section */}
      {tasks.length > 0 && (
        <div className="mb-10 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300">
          <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            Practice Tasks
            <span className="text-sm font-normal text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
              {tasks.length}
            </span>
          </h3>
          <div className="grid gap-4">
            {tasks.map((task) => (
              <div 
                key={task.id} 
                className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-blue-200 transition-all group"
              >
                <div className="flex-1">
                  <p className="text-slate-700 font-medium">{task.description}</p>
                </div>
                <button 
                  onClick={() => handleTryTask(task.id)}
                  disabled={assessmentLoading}
                  className="bg-slate-900 text-white px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-blue-600 transition-all flex items-center gap-2 shrink-0 group-hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {assessmentLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <PlayCircle className="w-4 h-4" />
                  )}
                  Try Task
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex justify-center gap-4">
        <button 
          onClick={() =>router.push("/dashboard/courses")}
          disabled={assessmentLoading}
          className="bg-white text-slate-900 border border-slate-200 px-8 py-4 rounded-xl text-lg font-bold hover:bg-slate-50 transition-all flex items-center gap-2 disabled:opacity-50"
        >
         <ArrowLeft className="w-5 h-5" />
          Back to Courses 
        </button>
        
      </div>
    </div>
  );
}
