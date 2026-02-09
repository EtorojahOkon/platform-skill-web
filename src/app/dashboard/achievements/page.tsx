"use client";

import React from "react";
import {
  Trophy,
  Flame,
  Target,
  Zap,
  Star,
  Lock,
  Crown,
  TrendingUp,
  Medal,
  Calendar,
  Share2,
  ArrowUp,
} from "lucide-react";

export default function AchievementsPage() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* --- Header / Level Banner --- */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 py-8 md:py-12">
          <div className="flex flex-col md:flex-row items-center gap-8">
            {/* Level Badge */}
            <div className="relative w-32 h-32 flex-shrink-0">
              <div className="absolute inset-0 bg-blue-100 rounded-full animate-pulse"></div>
              <div className="absolute inset-2 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex flex-col items-center justify-center text-white shadow-xl border-4 border-white">
                <span className="text-xs font-bold uppercase tracking-wider opacity-80">
                  Level
                </span>
                <span className="text-5xl font-extrabold leading-none">12</span>
              </div>
              <div className="absolute -bottom-2 -right-2 bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-xs font-bold border-2 border-white shadow-sm flex items-center gap-1">
                <Crown className="w-3 h-3 fill-current" /> Top 5%
              </div>
            </div>

            {/* Progress & Stats */}
            <div className="flex-1 w-full text-center md:text-left">
              <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">
                Excel Wizard
              </h1>
              <p className="text-slate-500 mb-6">
                You've earned{" "}
                <span className="font-bold text-blue-600">12,450 XP</span>{" "}
                total. Keep it up!
              </p>

              {/* Progress Bar */}
              <div className="relative h-6 bg-slate-100 rounded-full overflow-hidden mb-2">
                <div className="absolute top-0 left-0 h-full bg-blue-500 w-[75%] rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]">
                  <div className="absolute inset-0 bg-white/20 animate-[shimmer_2s_infinite]"></div>
                </div>
                <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-slate-600 z-10">
                  1,250 XP to Level 13
                </span>
              </div>
            </div>

            {/* Daily Streak Card */}
            <div className="bg-orange-50 border border-orange-100 p-4 rounded-2xl flex items-center gap-4 min-w-[200px]">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center text-orange-600">
                <Flame className="w-6 h-6 fill-current animate-bounce-slow" />
              </div>
              <div>
                <p className="text-xs text-orange-600 font-bold uppercase">
                  Daily Streak
                </p>
                <p className="text-2xl font-extrabold text-orange-900">
                  14 Days
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* --- Main Content Grid --- */}
      <main className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* LEFT COL: Badges */}
          <div className="lg:col-span-2 space-y-8">
            {/* Category: Milestones */}
            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Medal className="w-5 h-5 text-purple-600" /> Milestones
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <BadgeCard
                  title="First Steps"
                  desc="Complete your first lesson."
                  icon={<Target />}
                  color="bg-green-500"
                  unlocked
                  date="Unlocked Jan 10"
                />
                <BadgeCard
                  title="Centurion"
                  desc="Complete 100 tasks correctly."
                  icon={<Zap />}
                  color="bg-yellow-500"
                  unlocked
                  date="Unlocked Jan 22"
                />
                <BadgeCard
                  title="Marathon Runner"
                  desc="Learn for 2 hours in one session."
                  icon={<TrendingUp />}
                  color="bg-purple-500"
                  progress={65} // In Progress
                />
                <BadgeCard
                  title="Syntax Sniper"
                  desc="Complete 5 code challenges with 0 errors."
                  icon={<Star />}
                  color="bg-red-500"
                  progress={20}
                />
              </div>
            </section>

            {/* Category: Hidden Gems */}
            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Lock className="w-5 h-5 text-slate-400" /> Locked Achievements
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[1, 2, 3].map((_, i) => (
                  <div
                    key={i}
                    className="bg-white p-6 rounded-2xl border border-slate-200 opacity-60 flex flex-col items-center text-center grayscale"
                  >
                    <div className="w-14 h-14 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                      <Lock className="w-6 h-6 text-slate-400" />
                    </div>
                    <h4 className="font-bold text-slate-900">???</h4>
                    <p className="text-xs text-slate-500 mt-1">
                      Keep learning to reveal.
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* RIGHT COL: Leaderboard & Stats */}
          <div className="space-y-6">
            {/* Leaderboard Widget */}
            <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
              <div className="bg-slate-900 p-4 flex justify-between items-center text-white">
                <div className="flex items-center gap-2">
                  <Trophy className="w-4 h-4 text-yellow-400" />
                  <span className="font-bold">Weekly Ranking</span>
                </div>
                <span className="text-xs bg-white/20 px-2 py-1 rounded text-white font-medium">
                  Reset in 2d
                </span>
              </div>

              <div className="divide-y divide-slate-100">
                {/* Top 3 */}
                {[
                  {
                    name: "Sarah J.",
                    xp: "4,200",
                    rank: 1,
                    avatar: "bg-green-200",
                  },
                  {
                    name: "Mike Chen",
                    xp: "3,850",
                    rank: 2,
                    avatar: "bg-blue-200",
                  },
                  {
                    name: "Alex Designer",
                    xp: "3,100",
                    rank: 3,
                    me: true,
                    avatar: "bg-purple-200",
                  },
                  {
                    name: "Emily R.",
                    xp: "2,900",
                    rank: 4,
                    avatar: "bg-yellow-200",
                  },
                  {
                    name: "David K.",
                    xp: "2,400",
                    rank: 5,
                    avatar: "bg-red-200",
                  },
                ].map((user) => (
                  <div
                    key={user.rank}
                    className={`p-4 flex items-center gap-3 ${user.me ? "bg-blue-50" : "hover:bg-slate-50"}`}
                  >
                    <div
                      className={`w-6 text-center font-bold ${user.rank <= 3 ? "text-yellow-600" : "text-slate-400"}`}
                    >
                      #{user.rank}
                    </div>
                    <div
                      className={`w-8 h-8 rounded-full ${user.avatar} border border-white shadow-sm`}
                    ></div>
                    <div className="flex-1 min-w-0">
                      <p
                        className={`text-sm font-bold truncate ${user.me ? "text-blue-700" : "text-slate-900"}`}
                      >
                        {user.name} {user.me && "(You)"}
                      </p>
                    </div>
                    <div className="text-sm font-medium text-slate-600">
                      {user.xp} XP
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-3 text-center border-t border-slate-100">
                <button className="text-xs font-bold text-blue-600 hover:text-blue-700">
                  View Full Leaderboard
                </button>
              </div>
            </div>

            {/* Recent Activity Log */}
            <div className="bg-white rounded-3xl border border-slate-200 p-6">
              <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-slate-400" /> History
              </h3>
              <div className="space-y-4 relative">
                {/* Vertical Line */}
                <div className="absolute left-2.5 top-2 bottom-2 w-0.5 bg-slate-100"></div>

                {[
                  {
                    title: 'Completed "Pivot Tables"',
                    xp: "+250 XP",
                    time: "2h ago",
                    color: "bg-green-500",
                  },
                  {
                    title: "Daily Streak Bonus",
                    xp: "+50 XP",
                    time: "Yesterday",
                    color: "bg-orange-500",
                  },
                  {
                    title: "Assessment Completed",
                    xp: "+500 XP",
                    time: "2d ago",
                    color: "bg-blue-500",
                  },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 relative z-10">
                    <div
                      className={`w-5 h-5 rounded-full ${item.color} border-4 border-white shadow-sm flex-shrink-0`}
                    ></div>
                    <div>
                      <p className="text-xs text-slate-500">{item.time}</p>
                      <p className="text-sm font-bold text-slate-900">
                        {item.title}
                      </p>
                      <p className="text-xs font-bold text-green-600">
                        {item.xp}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Share Card */}
            <div className="bg-indigo-600 rounded-3xl p-6 text-white text-center shadow-lg shadow-indigo-200">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur">
                <Share2 className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-bold text-lg mb-2">Show off your stats</h3>
              <p className="text-indigo-100 text-sm mb-6">
                Share your "Excel Wizard" badge on LinkedIn.
              </p>
              <button className="w-full bg-white text-indigo-600 py-2 rounded-xl font-bold text-sm hover:bg-indigo-50 transition-colors">
                Share Profile
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

// --- Component: Badge Card ---
function BadgeCard({
  title,
  desc,
  icon,
  color,
  unlocked = false,
  progress,
  date,
}: any) {
  return (
    <div
      className={`
         relative p-5 rounded-2xl border-2 transition-all group overflow-hidden
         ${
           unlocked
             ? "bg-white border-slate-100 shadow-sm hover:shadow-md hover:border-blue-200"
             : "bg-slate-50 border-slate-100 opacity-90"
         }
      `}
    >
      {/* Confetti Background for Unlocked */}
      {unlocked && (
        <div className="absolute top-0 right-0 p-2 opacity-10">
          <Star
            className="w-24 h-24 text-yellow-400 rotate-12"
            fill="currentColor"
          />
        </div>
      )}

      <div className="flex items-start gap-4 relative z-10">
        <div
          className={`w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-md ${unlocked ? color : "bg-slate-200 text-slate-400"}`}
        >
          {React.cloneElement(icon as React.ReactElement<any>, {
            className: "w-6 h-6",
          })}
        </div>
        <div className="flex-1">
          <h3
            className={`font-bold ${unlocked ? "text-slate-900" : "text-slate-500"}`}
          >
            {title}
          </h3>
          <p className="text-xs text-slate-500 mt-1 mb-3">{desc}</p>

          {unlocked ? (
            <div className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-green-600 bg-green-50 px-2 py-1 rounded-full">
              <Medal className="w-3 h-3" /> {date}
            </div>
          ) : (
            <div className="w-full">
              <div className="flex justify-between text-[10px] font-bold text-slate-400 mb-1">
                <span>Progress</span>
                <span>{progress}%</span>
              </div>
              <div className="h-1.5 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className={`h-full ${color} opacity-70`}
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
