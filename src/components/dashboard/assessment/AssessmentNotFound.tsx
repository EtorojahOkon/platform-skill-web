import React from "react";
import { AlertTriangle, ArrowLeft } from "lucide-react";
import Link from "next/link";

export function AssessmentNotFound() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 text-center animate-in fade-in zoom-in-95 duration-500">
      <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6">
        <AlertTriangle className="w-10 h-10 text-red-500" />
      </div>

      <h1 className="text-3xl font-bold text-slate-900 mb-4">
        Assessment Not Found
      </h1>
      <p className="text-slate-600 text-lg mb-8 max-w-lg mx-auto">
        We couldn&apos;t find the assessment session you&apos;re looking for. It
        may have expired or the link might be incorrect.
      </p>

      <Link
        href="/dashboard"
        className="bg-slate-900 text-white px-8 py-3 rounded-xl text-lg font-bold hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 flex items-center justify-center gap-2"
      >
        <ArrowLeft className="w-5 h-5" /> Back to Dashboard
      </Link>
    </div>
  );
}
