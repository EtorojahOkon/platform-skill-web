"use client";

import React from "react";
import { Plus } from "lucide-react";
import { useAssessment } from "@/hooks";

interface CourseFilterProps {
  filter: "all" | "active" | "completed";
  onFilterChange: (filter: "all" | "active" | "completed") => void;
}

export default function CourseFilter({
  filter,
  onFilterChange,
}: CourseFilterProps) {
  const { startAssessment, loading } = useAssessment();

  const handleAddCourse = async () => {
    await startAssessment();
  };

  return (
    <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
      {/* Filter Tabs */}
      <div className="bg-white p-1 rounded-xl border border-slate-200 inline-flex shadow-sm">
        {["all", "active", "completed"].map((f) => (
          <button
            key={f}
            onClick={() => onFilterChange(f as "all" | "active" | "completed")}
            className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all ${
              filter === f
                ? "bg-slate-900 text-white shadow-sm"
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Add Course Button */}
      <button
        onClick={handleAddCourse}
        disabled={loading}
        className="w-fit md:w-auto px-6 py-2.5 bg-slate-900 text-white rounded-xl font-medium text-sm hover:bg-slate-800 transition-colors flex items-center justify-center gap-2 shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <Plus className="w-4 h-4" />
        Add New Course
      </button>
    </div>
  );
}
