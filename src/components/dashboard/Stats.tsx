"use client";

import { CheckCircle2, Clock, Flame } from "lucide-react";
import React from "react";

function StatCard({
  label,
  value,
  icon,
  sub,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
  sub: string;
}) {
  return (
    <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
      <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center border border-slate-100">
        {icon}
      </div>
      <div>
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
          {label}
        </p>
        <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
        <p className="text-xs text-slate-400">{sub}</p>
      </div>
    </div>
  );
}

export default function Stats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <StatCard
        label="Daily Streak"
        value="3 Days"
        icon={<Flame className="w-5 h-5 text-orange-500" />}
        sub="Best: 12 days"
      />
      <StatCard
        label="Time Spent"
        value="4h 12m"
        icon={<Clock className="w-5 h-5 text-blue-500" />}
        sub="This week"
      />
      <StatCard
        label="Tasks Done"
        value="24"
        icon={<CheckCircle2 className="w-5 h-5 text-green-500" />}
        sub="Top 10%"
      />
    </div>
  );
}
