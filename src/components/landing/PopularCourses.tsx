import React from "react";
import { ArrowRight, Table, Layout, Code2, Zap, Users } from "lucide-react";
import Link from "next/link";

export function PopularCourses() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
              Popular Tracks
            </h2>
            <p className="text-slate-600">Choose a tool to master today.</p>
          </div>
          <Link
            href="/dashboard/courses"
            className="text-blue-600 font-bold hover:text-blue-700 flex items-center gap-2"
          >
            View all courses <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Excel Mastery",
              level: "Beginner to Pro",
              color: "text-green-600",
              bg: "bg-green-50",
              icon: <Table />,
              lessons: 12,
              students: "2.4k",
            },
            {
              title: "Figma UI/UX",
              level: "Intermediate",
              color: "text-purple-600",
              bg: "bg-purple-50",
              icon: <Layout />,
              lessons: 24,
              students: "1.8k",
            },
            {
              title: "VS Code Power User",
              level: "Advanced",
              color: "text-blue-600",
              bg: "bg-blue-50",
              icon: <Code2 />,
              lessons: 8,
              students: "5k",
            },
          ].map((course, i) => (
            <div
              key={i}
              className="group bg-white border border-slate-100 rounded-3xl overflow-hidden hover:shadow-2xl transition-all hover:-translate-y-1"
            >
              {/* Card Header Image Placeholder */}
              <div
                className={`h-48 ${course.bg} flex items-center justify-center relative`}
              >
                <div
                  className={`p-6 bg-white rounded-2xl shadow-sm ${course.color}`}
                >
                  {React.cloneElement(course.icon as React.ReactElement<any>, {
                    size: 48,
                  })}
                </div>
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-slate-700 shadow-sm">
                  {course.level}
                </div>
              </div>

              <div className="p-6">
                <div className="flex justify-between items-center text-xs font-semibold text-slate-500 mb-3">
                  <span className="flex items-center gap-1">
                    <Zap className="w-3 h-3" /> {course.lessons} Lessons
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="w-3 h-3" /> {course.students}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {course.title}
                </h3>
                <p className="text-slate-500 text-sm mb-6">
                  Master the interface, shortcuts, and hidden features with AI
                  guidance.
                </p>

                <button className="w-full py-3 rounded-xl border-2 border-slate-100 font-bold text-slate-700 hover:border-blue-600 hover:text-blue-600 transition-all">
                  Start Track
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
