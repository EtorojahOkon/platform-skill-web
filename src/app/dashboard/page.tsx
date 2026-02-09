"use client";

import React, { useEffect } from "react";
import { Greeting, Goals, NoCourses, Stats } from "@/components/dashboard";
import { useCourse } from "@/hooks";
import { PageLoader } from "@/components/ui";
import { CurrentCourse } from "@/components/dashboard/courses";

export default function DashboardPage() {
  const { loading, courses, getCourses } = useCourse();

  useEffect(() => {
    getCourses();
  }, []);

  if (loading) {
    return <PageLoader />;
  }

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <Greeting />

      {courses.length === 0 && <NoCourses />}
      {courses.length > 0 && (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-8">
          <Stats />

          <div className="grid lg:grid-cols-3 gap-8">
            <CurrentCourse course={courses[0]} />
            <Goals />
          </div>
        </div>
      )}
    </div>
  );
}
