import React from "react";
import { Zap, Flame, BookOpen } from "lucide-react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex bg-white">
      <div className="flex-1 flex flex-col justify-center px-4 sm:px-6 lg:px-20 xl:px-24 bg-white z-10">
        <div className="mx-auto w-full max-w-sm lg:w-96">{children}</div>
      </div>

      <div className="hidden lg:block relative w-0 flex-1 bg-slate-50">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "radial-gradient(#0f172a 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        ></div>

        <div className="flex flex-col justify-center h-full px-12">
          <div className="relative max-w-md mx-auto w-full">
            <div className="absolute -top-12 -right-8 w-24 h-24 bg-blue-100 rounded-full blur-2xl opacity-60"></div>
            <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-purple-100 rounded-full blur-2xl opacity-60"></div>

            <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 p-8 relative z-10">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-100 rounded-lg text-green-700">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">Excel Mastery</h3>
                    <p className="text-xs text-slate-500">Intermediate Track</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1 bg-orange-50 text-orange-600 rounded-full text-xs font-bold border border-orange-100">
                  <Flame className="w-3 h-3 fill-current" />
                  <span>12 Day Streak</span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                  <p className="text-xs font-semibold text-slate-400 uppercase mb-2">
                    Next Lesson
                  </p>
                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full border-2 border-slate-300 mt-0.5"></div>
                    <div>
                      <p className="font-medium text-slate-900">
                        Advanced VLOOKUP & XLOOKUP
                      </p>
                      <p className="text-sm text-slate-500 mt-1">
                        Estimated time: 15 mins
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="flex-1 p-3 rounded-xl border border-slate-100 text-center">
                    <div className="text-2xl font-bold text-slate-900">84%</div>
                    <div className="text-xs text-slate-500">Course Avg.</div>
                  </div>
                  <div className="flex-1 p-3 rounded-xl border border-slate-100 text-center">
                    <div className="text-2xl font-bold text-slate-900">14</div>
                    <div className="text-xs text-slate-500">Tasks Done</div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-slate-900 flex items-center justify-center">
                    <Zap className="w-4 h-4 text-white" fill="currentColor" />
                  </div>
                  <p className="text-xs text-slate-600 italic">
                    &ldquo;Last time you struggled with Pivot Tables. We&apos;ll
                    review that today.&rdquo;
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 -right-6 z-0 w-full bg-slate-100 rounded-2xl h-full border border-slate-200"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
