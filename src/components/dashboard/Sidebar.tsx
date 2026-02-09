"use client";

import React from "react";
import { Zap, LayoutDashboard, BookOpen, Trophy, X } from "lucide-react";
import Link from "next/link";
import { useUserStore } from "@/store";
import Image from "next/image";

function NavItem({
  url,
  icon,
  label,
  active = false,
}: {
  url: string;
  icon: React.ReactNode;
  label: string;
  active?: boolean;
}) {
  return (
    <Link
      href={url}
      className={`
      flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors
      ${active ? "bg-blue-50 text-blue-700" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"}
    `}
    >
      <span className="w-5 h-5 flex items-center justify-center">{icon}</span>
      {label}
    </Link>
  );
}

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const { user } = useUserStore();

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`
        fixed inset-y-0 left-0 w-64 bg-white border-r border-slate-100 flex flex-col z-40
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
        md:translate-x-0 md:static md:h-screen md:z-20
      `}
      >
        <div className="h-20 flex-shrink-0 flex items-center px-8 border-b border-slate-50">
          <div className="flex items-center gap-2 flex-1">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" fill="currentColor" />
            </div>
            <span className="font-bold text-lg tracking-tight text-slate-900">
              SkillSync
            </span>
          </div>
          <button
            onClick={onClose}
            className="md:hidden w-8 h-8 flex items-center justify-center text-slate-400 hover:text-slate-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 min-h-0 px-4 py-6 space-y-1 overflow-y-auto">
          <NavItem
            url="/dashboard"
            icon={<LayoutDashboard />}
            label="Dashboard"
            active
          />
          <NavItem
            url="/dashboard/courses"
            icon={<BookOpen />}
            label="My Courses"
          />
          <NavItem
            url="/dashboard/achievements"
            icon={<Trophy />}
            label="Achievements"
          />
        </nav>

        <Link
          href="/dashboard/profile"
          className="hidden md:block p-4 border-t border-slate-100 flex-shrink-0"
        >
          <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer">
            <div className="w-10 h-10 rounded-full bg-slate-200 border-2 border-white shadow-sm overflow-hidden">
              {user?.avatar && (
                <Image
                  src={user?.avatar as string}
                  alt={user?.name as string}
                  width={40}
                  height={40}
                />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-slate-900 truncate">
                {user?.name}
              </p>
              <p className="text-xs text-slate-500 truncate">Free Plan</p>
            </div>
          </div>
        </Link>
      </aside>
    </>
  );
}
