"use client";

import { Bell, Menu } from "lucide-react";
import Link from "next/link";
import { useSidebar } from "@/app/dashboard/layout";
import Image from "next/image";
import { useUserStore } from "@/store";

export default function Header() {
  const { toggleSidebar } = useSidebar();
  const { user } = useUserStore();
  return (
    <header className="h-20 bg-white/80 backdrop-blur-md sticky top-0 z-10 px-4 md:px-8 flex items-center justify-between border-b border-slate-100">
      <div className="flex items-center gap-4">
        {/* Mobile Sidebar Toggle */}
        <button
          onClick={toggleSidebar}
          className="md:hidden w-10 h-10 rounded-full bg-white border border-slate-100 flex items-center justify-center text-slate-500 hover:text-blue-600 hover:border-blue-100 transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>
      </div>

      <div className="flex items-center gap-4">
        {/* Desktop Bell Icon */}
        <button className="hidden md:flex w-10 h-10 rounded-full bg-white border border-slate-100 items-center justify-center text-slate-500 hover:text-blue-600 hover:border-blue-100 transition-colors relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>

        {/* Mobile Profile Avatar */}
        <Link
          href="/dashboard/profile"
          className="md:hidden w-10 h-10 rounded-full bg-slate-200 border-2 border-white shadow-sm overflow-hidden"
        >
          {user?.avatar && (
            <Image
              src={user?.avatar as string}
              alt={user?.name as string}
              width={40}
              height={40}
            />
          )}
        </Link>
      </div>
    </header>
  );
}
