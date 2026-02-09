"use client";

import {
  ArrowRight,
  Code2,
  LayoutDashboard,
  Loader2,
  Plus,
  Table,
} from "lucide-react";
import { useAssessment } from "@/hooks";

export default function NoCourses() {
  const { startAssessment, loading } = useAssessment();

  const handleStartAssessment = async () => {
    await startAssessment();
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Hero Empty State */}
      <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 border-dashed shadow-sm mb-8">
        <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
          <LayoutDashboard className="w-10 h-10 text-blue-600" />
        </div>
        <h2 className="text-xl font-bold text-slate-900 mb-2">
          Your dashboard is looking a bit empty
        </h2>
        <p className="text-slate-600 max-w-md mx-auto mb-8">
          You haven&apos;t started any tracks yet. Pick a tool to let our AI
          assess your skills and build a custom curriculum.
        </p>
        <button
          disabled={loading}
          onClick={handleStartAssessment}
          className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 transition-colors inline-flex items-center gap-2 shadow-lg shadow-blue-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <>
              <Plus className="w-5 h-5" /> Start Your First Track
            </>
          )}
        </button>
      </div>

      {/* Recommended Starter Tracks */}
      <h3 className="text-lg font-bold text-slate-900 mb-4">
        Recommended for Beginners
      </h3>
      <div className="grid md:grid-cols-3 gap-6">
        <CourseCard
          title="Excel Essentials"
          desc="Master the ribbon and basic formulas."
          icon={<Table className="w-6 h-6 text-green-600" />}
          color="bg-green-50"
        />
        <CourseCard
          title="Figma 101"
          desc="Frames, Shapes, and Auto-layout basics."
          icon={<LayoutDashboard className="w-6 h-6 text-purple-600" />}
          color="bg-purple-50"
        />
        <CourseCard
          title="VS Code Setup"
          desc="Extensions and environment config."
          icon={<Code2 className="w-6 h-6 text-blue-600" />}
          color="bg-blue-50"
        />
      </div>
    </div>
  );
}

function CourseCard({
  title,
  desc,
  icon,
  color,
}: {
  title: string;
  desc: string;
  icon: React.ReactNode;
  color: string;
}) {
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all cursor-pointer group">
      <div
        className={`w-12 h-12 ${color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
      >
        {icon}
      </div>
      <h4 className="font-bold text-slate-900 mb-1">{title}</h4>
      <p className="text-sm text-slate-500 mb-4">{desc}</p>
      <div className="flex items-center text-blue-600 text-sm font-bold gap-1">
        Start Track <ArrowRight className="w-4 h-4" />
      </div>
    </div>
  );
}
