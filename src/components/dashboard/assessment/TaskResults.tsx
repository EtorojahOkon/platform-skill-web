import React from "react";
import { Clock, ArrowRight } from "lucide-react";
import { Assessment } from "@/types/assessment";
import { useRouter } from "next/navigation";
import { calculateTimeTaken } from "@/utils/dateUtils";

interface TaskResultsProps {
  assessment: Assessment;
}

export function TaskResults({ assessment }: TaskResultsProps) {
  const router = useRouter();

  const accuracy = assessment.rating ? (assessment.rating / 5) * 100 : 0;
  const efficiency = assessment.rating ? (assessment.rating / 5) * 100 : 0;
  const timeTaken = calculateTimeTaken(assessment);

  return (
    <div className="max-w-4xl w-full animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-slate-900">
          Task Analysis Complete
        </h1>
        <p className="text-slate-600">
          We&apos;ve analyzed your workflow and efficiency.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm text-center">
          <h3 className="text-lg font-semibold text-slate-700 mb-2">
            Efficiency
          </h3>
          <div className="text-4xl font-bold text-green-600">{efficiency}%</div>
          <p className="text-xs text-slate-500 mt-2">
            {efficiency >= 80
              ? "Top 10% of users"
              : efficiency >= 60
                ? "Above average"
                : "Needs improvement"}
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm text-center">
          <h3 className="text-lg font-semibold text-slate-700 mb-2">
            Time Taken
          </h3>
          <div className="text-4xl font-bold text-blue-600 flex items-center justify-center gap-2">
            <Clock className="w-6 h-6" /> {timeTaken}
          </div>
          <p className="text-xs text-slate-500 mt-2">Task completion time</p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm text-center">
          <h3 className="text-lg font-semibold text-slate-700 mb-2">
            Accuracy
          </h3>
          <div className="text-4xl font-bold text-purple-600">{accuracy}%</div>
          <p className="text-xs text-slate-500 mt-2">
            {accuracy === 100
              ? "Perfect execution!"
              : accuracy >= 80
                ? "Well done!"
                : "Keep practicing"}
          </p>
        </div>
      </div>

      {assessment.ai_comments && assessment.ai_comments.length > 0 && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm mb-8">
          <h3 className="font-bold text-slate-900 mb-4">AI Feedback</h3>
          <ul className="space-y-3">
            {assessment.ai_comments.map((comment, index) => (
              <li
                key={index}
                className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg"
              >
                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-xs shrink-0">
                  {index + 1}
                </div>
                <div>
                  <p className="text-sm text-slate-900">{comment}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex justify-center">
        <button
          onClick={() => router.push("/dashboard")}
          className="bg-blue-600 text-white px-10 py-4 rounded-xl text-lg font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 flex items-center gap-2 hover:scale-105"
        >
          Back to Dashboard <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
