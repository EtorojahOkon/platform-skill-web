"use client";

import { useUserStore } from "@/store";

export default function Greeting() {
  const { user } = useUserStore();

  return (
    <div className="mb-8">
      <h1 className="text-2xl font-bold text-slate-900">
        Hello, {user?.name}! 👋
      </h1>
    </div>
  );
}
