import React from "react";
import { Zap } from "lucide-react";

interface AuthHeaderProps {
  title: string;
  subtitle: string;
}

export function AuthHeader({ title, subtitle }: AuthHeaderProps) {
  return (
    <>
      <div className="flex items-center gap-2 mb-10">
        <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center">
          <Zap className="w-5 h-5 text-white" fill="currentColor" />
        </div>
        <span className="font-bold text-xl tracking-tight text-slate-900">
          SkillSync AI
        </span>
      </div>

      <div className="mb-8">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">
          {title}
        </h2>
        <p className="mt-2 text-sm text-slate-600">{subtitle}</p>
      </div>
    </>
  );
}
