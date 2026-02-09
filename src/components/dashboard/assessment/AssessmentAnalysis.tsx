import React from "react";
import { Zap } from "lucide-react";

export function AssessmentAnalysis() {
  return (
    <div className="text-center animate-in fade-in zoom-in-95 duration-500">
      <div className="relative w-24 h-24 mx-auto mb-8">
        <div className="absolute inset-0 border-4 border-slate-100 rounded-full"></div>
        <div className="absolute inset-0 border-4 border-blue-600 rounded-full border-t-transparent animate-spin"></div>
        <Zap
          className="absolute inset-0 m-auto w-8 h-8 text-blue-600 animate-pulse"
          fill="currentColor"
        />
      </div>
      <h2 className="text-2xl font-bold text-slate-900 mb-2">
        Analyzing your performance...
      </h2>
      <div className="h-6 overflow-hidden relative">
        <div className="animate-slide-up text-slate-500 space-y-2">
          <p>Calculating cursor velocity...</p>
          <p>Identifying shortcut usage gaps...</p>
          <p>Structuring lesson plan...</p>
        </div>
      </div>
    </div>
  );
}
