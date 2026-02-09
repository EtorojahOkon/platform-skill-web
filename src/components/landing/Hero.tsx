import { Play, Star, Users, Mic, Table, CheckCircle, Monitor } from "lucide-react";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative pt-16 pb-24 lg:pt-24 lg:pb-32 overflow-hidden bg-white rounded-b-[3rem] shadow-sm z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-50 border border-orange-100 text-orange-600 text-xs font-bold uppercase tracking-wide mb-6">
            <Star className="w-3 h-3 fill-current" /> New: Figma Auto-Layout AI
          </div>

          <h1 className="text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.15] mb-6">
            Your AI Tutor that <br />
            <span className="text-blue-600">sees what you do.</span>
          </h1>

          <p className="text-lg text-slate-600 mb-8 leading-relaxed max-w-lg">
            Experience the first learning platform with eyes. Share your screen,
            and our AI will guide your mouse, correct your code, and talk you
            through tasks in real-time.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/get-started"
              className="flex items-center justify-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 hover:-translate-y-1"
            >
              Start Learning Now
            </Link>
            <button className="flex items-center justify-center gap-2 bg-white text-slate-700 border border-slate-200 px-8 py-4 rounded-full text-lg font-bold hover:bg-slate-50 transition-all hover:-translate-y-1">
              <Play className="w-5 h-5 fill-current" /> Watch Demo
            </button>
          </div>

          <div className="mt-8 flex items-center gap-4 text-sm text-slate-500 font-medium">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className={`w-8 h-8 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center overflow-hidden`}
                >
                  <Users className="w-4 h-4 text-slate-400" />
                </div>
              ))}
            </div>
            <p>Join 10,000+ active learners</p>
          </div>
        </div>

        {/* Hero Visual (Floating Composition) */}
        <div className="relative lg:h-[600px] flex items-center justify-center">
          {/* Background Blob */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-50/50 rounded-full blur-3xl -z-10"></div>

          {/* Main Interface Card */}
          <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden transform rotate-[-2deg] hover:rotate-0 transition-transform duration-500">
            <div className="bg-slate-50 border-b border-slate-100 p-3 flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
            </div>
            <div className="p-6 bg-white min-h-[300px] space-y-4">
              {/* Mock Excel UI */}
              <div className="flex gap-4 mb-4">
                <div className="w-8 h-8 bg-green-100 rounded text-green-700 flex items-center justify-center">
                  <Table className="w-5 h-5" />
                </div>
                <div className="h-8 bg-slate-100 rounded w-full"></div>
              </div>
              <div className="grid grid-cols-4 gap-2">
                <div className="h-8 bg-blue-50 border border-blue-200 rounded col-span-1"></div>
                <div className="h-8 bg-slate-50 rounded col-span-1"></div>
                <div className="h-8 bg-slate-50 rounded col-span-1"></div>
                <div className="h-8 bg-slate-50 rounded col-span-1"></div>
              </div>
              <div className="space-y-2 pt-2">
                <div className="h-4 bg-slate-100 rounded w-3/4"></div>
                <div className="h-4 bg-slate-100 rounded w-full"></div>
                <div className="h-4 bg-slate-100 rounded w-5/6"></div>
              </div>
            </div>

            {/* AI Overlay Elements */}
            <div className="absolute top-1/3 right-10 bg-slate-900 text-white p-4 rounded-xl shadow-lg max-w-[200px] animate-bounce-slow">
              <div className="flex items-start gap-3">
                <Mic className="w-5 h-5 text-blue-400 shrink-0" />
                <p className="text-xs font-medium leading-relaxed">
                  "Select cell B4. You need to use the SUM function here."
                </p>
              </div>
              <div className="absolute -bottom-2 left-6 w-4 h-4 bg-slate-900 transform rotate-45"></div>
            </div>

            <div className="absolute bottom-10 left-10 bg-white border-2 border-green-500 text-slate-800 px-4 py-2 rounded-lg shadow-lg flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <span className="text-xs font-bold">Task Completed!</span>
            </div>
          </div>

          {/* Floating Badge Behind */}
          <div className="absolute top-10 right-0 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 transform rotate-6 z-[-1]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <Monitor className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-bold uppercase">
                  Mode
                </p>
                <p className="font-bold text-slate-900">Screen Share Active</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
