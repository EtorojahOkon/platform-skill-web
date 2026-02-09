import { Assessment } from "@/types/assessment";
import React from "react";
import { Monitor, AlertCircle, Mic, Camera } from "lucide-react";

interface AssessmentIntroProps {
  onStartCamera: () => void;
  onStartScreenShare: () => void;
  assessment?: Assessment;
}

export function AssessmentIntro({
  onStartCamera,
  onStartScreenShare,
  assessment,
}: AssessmentIntroProps) {
  let title = "Let's see what you can do";
  let description =
    "We need to calibrate the AI to your actual skill level. Share your screen, open your tool, and complete 3 quick tasks.";

  if (assessment?.assessable_type === "lesson") {
    title = "Ready for your lesson?";
    description =
      "I'll guide you through this lesson step-by-step. Share your screen so I can see your progress and help you out.";
  } else if (assessment?.assessable_type === "task") {
    title = "Time to demonstrate your skills";
    description =
      "Show me how you tackle this task. Share your screen and walk me through your solution.";
  }

  return (
    <div className="max-w-2xl w-full text-center animate-in fade-in zoom-in-95 duration-500">
      <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-8 relative">
        <Monitor className="w-10 h-10 text-blue-600" />
        <div className="absolute top-0 right-0 w-6 h-6 bg-yellow-400 rounded-full border-4 border-white flex items-center justify-center">
          <AlertCircle className="w-3 h-3 text-yellow-800" />
        </div>
      </div>

      <h1 className="text-3xl font-bold text-slate-900 mb-4">{title}</h1>
      <p className="text-slate-600 text-lg mb-8 max-w-lg mx-auto">
        {description}
      </p>

      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm text-left mb-8 max-w-lg mx-auto">
        <h3 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
          <Mic className="w-4 h-4 text-slate-400" /> Assessment Rules:
        </h3>
        <ul className="space-y-3 text-sm text-slate-600">
          <li className="flex items-start gap-2">
            <span className="w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold shrink-0">
              1
            </span>
            Don&apos;t worry about mistakes. The AI learns from them.
          </li>
          <li className="flex items-start gap-2">
            <span className="w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold shrink-0">
              2
            </span>
            Try to use keyboard shortcuts if you know them.
          </li>
          <li className="flex items-start gap-2">
            <span className="w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold shrink-0">
              3
            </span>
            Speak out loud if you are stuck.
          </li>
        </ul>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-center w-full max-w-lg mx-auto">
        {/* <button
          onClick={onStartCamera}
          className="flex-1 bg-white text-slate-900 border-2 border-slate-200 px-8 py-4 rounded-xl text-lg font-bold hover:border-blue-600 hover:text-blue-600 transition-all flex items-center justify-center gap-2 group"
        >
          <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center group-hover:bg-blue-50 transition-colors">
            <Camera className="w-5 h-5" />
          </div>
          Enable Camera
        </button> */}

        <button
          onClick={onStartScreenShare}
          className="flex-1 bg-slate-900 text-white px-8 py-4 rounded-xl text-lg font-bold hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 flex items-center justify-center gap-2"
        >
          <Monitor className="w-5 h-5" /> Share Screen
        </button>
      </div>
    </div>
  );
}
