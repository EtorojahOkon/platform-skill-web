"use client";

import { Header, Sidebar } from "@/components/dashboard";
import { useState, createContext, useContext } from "react";

const SidebarContext = createContext<{
  toggleSidebar: () => void;
}>({ toggleSidebar: () => {} });

export const useSidebar = () => useContext(SidebarContext);

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <SidebarContext.Provider
      value={{ toggleSidebar: () => setIsSidebarOpen(!isSidebarOpen) }}
    >
      <div className="min-h-screen bg-slate-50 flex font-sans text-slate-900">
        <Sidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />
        <main className="flex-1 relative">
          <Header />
          {children}
        </main>
      </div>
    </SidebarContext.Provider>
  );
}
