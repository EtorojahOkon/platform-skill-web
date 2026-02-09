"use client";

import React, { useState, useEffect } from "react";
import {
  User as UserIcon,
  Zap,
  LogOut,
  Check,
  Mail,
  Trash2,
  RefreshCw,
  Camera,
  Loader2,
} from "lucide-react";
import { useUserStore } from "@/store";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import Image from "next/image";

export default function SettingsPage() {
  const router = useRouter();
  const { user, voiceConfig, setVoiceConfig, removeUser } = useUserStore();
  const [activeTab, setActiveTab] = useState("profile");

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "include",
      });
    } catch {
    } finally {
      removeUser();
      router.replace("/login");
      toast.success("Logged out successfully");
    }
  };

  const handleVoiceChange = (voiceName: string) => {
    setVoiceConfig({ voiceName });
    toast.success(`Voice changed to ${voiceName}`);
  };

  const handleSpeedChange = (speed: number) => {
    setVoiceConfig({ speed });
  };

  const handleStyleChange = (style: string) => {
    setVoiceConfig({ teachingStyle: style });
    toast.success(`Style updated to ${style}`);
  };

  // Menu Items
  const menuItems = [
    {
      id: "profile",
      label: "My Profile",
      icon: <UserIcon className="w-4 h-4" />,
    },
    { id: "ai-tutor", label: "AI Tutor", icon: <Zap className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 w-full max-w-[100vw] overflow-x-hidden">
      <main className="max-w-5xl mx-auto p-4 md:p-8">
        <div className="flex flex-col md:flex-row gap-8">
          {/* --- Sidebar Navigation --- */}
          <aside className="w-full md:w-64 flex-shrink-0">
            <nav className="space-y-1">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`
                    w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-all
                    ${
                      activeTab === item.id
                        ? "bg-white text-blue-600 shadow-sm ring-1 ring-slate-200"
                        : "text-slate-600 hover:bg-white hover:text-slate-900"
                    }
                  `}
                >
                  {item.icon}
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="mt-4 pt-4 md:mt-8 md:pt-8 border-t border-slate-200 px-4">
              <button
                onClick={handleLogout}
                className="flex items-center gap-3 text-sm font-medium text-red-600 hover:text-red-700 transition-colors"
              >
                <LogOut className="w-4 h-4" /> Sign Out
              </button>
            </div>
          </aside>

          {/* --- Content Area --- */}
          <div className="flex-1 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* PROFILE TAB */}
            {activeTab === "profile" && (
              <>
                <div className="bg-white rounded-2xl border border-slate-200 p-5 md:p-8 shadow-sm">
                  <h2 className="text-lg font-bold text-slate-900 mb-6">
                    Public Profile
                  </h2>

                  {/* Avatar Upload */}
                  <div className="flex flex-col sm:flex-row items-center gap-6 mb-8 text-center sm:text-left">
                    <div className="w-20 h-20 rounded-full bg-slate-100 border-2 border-slate-200 overflow-hidden relative group">
                      {user?.avatar && (
                        <Image
                          src={user?.avatar}
                          alt="Avatar"
                          className="w-full h-full object-cover"
                        />
                      )}
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                        <Camera className="w-6 h-6 text-white" />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900">{user?.name}</h3>
                      <p className="text-sm text-slate-500">{user?.email}</p>
                    </div>
                  </div>

                  {/* Form */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                        Full Name
                      </label>
                      <input
                        type="text"
                        defaultValue={user?.name}
                        disabled
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-500 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm transition-all cursor-not-allowed"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                        Email Address
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                        <input
                          type="email"
                          defaultValue={user?.email}
                          disabled
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-500 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm cursor-not-allowed"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-red-100 p-5 md:p-8 shadow-sm">
                  <h2 className="text-lg font-bold text-red-600 mb-2">
                    Danger Zone
                  </h2>
                  <p className="text-sm text-slate-500 mb-6">
                    Permanently delete your account and all of your content.
                  </p>
                  <button className="flex items-center gap-2 text-red-600 border border-red-200 bg-red-50 px-4 py-2 rounded-lg text-sm font-bold hover:bg-red-100 transition-colors">
                    <Trash2 className="w-4 h-4" /> Delete Account
                  </button>
                </div>
              </>
            )}

            {/* AI TUTOR TAB */}
            {activeTab === "ai-tutor" && (
              <>
                <div className="bg-white rounded-2xl border border-slate-200 p-5 md:p-8 shadow-sm">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
                      <Zap className="w-6 h-6" />
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-slate-900">
                        Voice & Personality
                      </h2>
                      <p className="text-sm text-slate-500">
                        Customize how your AI teacher speaks and interacts with
                        you.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-8">
                    {/* Voice Selection */}
                    <div className="space-y-3">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                        Voice Model
                      </label>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {[
                          { name: "Puck", desc: "Clear & Crisp" },
                          { name: "Charon", desc: "Deep & Calm" },
                          { name: "Aoede", desc: "Soft & Gentle" },
                          { name: "Fenrir", desc: "Energetic & Fast" },
                          { name: "Kore", desc: "Warm & Friendly" },
                        ].map((voice) => (
                          <button
                            key={voice.name}
                            onClick={() => handleVoiceChange(voice.name)}
                            className={`
                              flex flex-col items-start p-4 rounded-xl border-2 transition-all text-left
                              ${
                                voiceConfig.voiceName === voice.name
                                  ? "border-blue-600 bg-blue-50 ring-1 ring-blue-600"
                                  : "border-slate-100 hover:border-blue-200 bg-white"
                              }
                            `}
                          >
                            <div className="flex justify-between w-full mb-1">
                              <span
                                className={`font-bold ${voiceConfig.voiceName === voice.name ? "text-blue-900" : "text-slate-900"}`}
                              >
                                {voice.name}
                              </span>
                              {voiceConfig.voiceName === voice.name && (
                                <Check className="w-4 h-4 text-blue-600" />
                              )}
                            </div>
                            <span className="text-xs text-slate-500">
                              {voice.desc}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="h-px bg-slate-100 w-full" />

                    {/* Speaking Rate */}
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                          Speaking Rate
                        </label>
                        <span className="text-sm font-mono text-slate-700 bg-slate-100 px-2 py-0.5 rounded">
                          {voiceConfig.speed}x
                        </span>
                      </div>
                      <input
                        type="range"
                        min="0.5"
                        max="2.0"
                        step="0.1"
                        value={voiceConfig.speed}
                        onChange={(e) =>
                          handleSpeedChange(parseFloat(e.target.value))
                        }
                        className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                      />
                      <div className="flex justify-between text-xs text-slate-400 font-medium">
                        <span>Slow (0.5x)</span>
                        <span>Normal (1.0x)</span>
                        <span>Fast (2.0x)</span>
                      </div>
                    </div>

                    <div className="h-px bg-slate-100 w-full" />

                    {/* Teaching Style */}
                    <div className="space-y-3">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                        Teaching Style
                      </label>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {[
                          {
                            title: "Supportive",
                            desc: "Encouraging, helpful hints.",
                          },
                          {
                            title: "Strict",
                            desc: "Focus on accuracy, minimal hints.",
                          },
                          {
                            title: "Fast Paced",
                            desc: "Quick instructions for pros.",
                          },
                        ].map((style, i) => (
                          <button
                            key={style.title}
                            onClick={() => handleStyleChange(style.title)}
                            className={`p-4 rounded-xl border-2 transition-all text-left ${
                              voiceConfig.teachingStyle === style.title
                                ? "border-blue-600 bg-blue-50 ring-1 ring-blue-600"
                                : "border-slate-100 hover:border-blue-200 bg-white"
                            }`}
                          >
                            <div className="flex justify-between items-center mb-1">
                              <h4
                                className={`font-bold ${
                                  voiceConfig.teachingStyle === style.title
                                    ? "text-blue-900"
                                    : "text-slate-900"
                                }`}
                              >
                                {style.title}
                              </h4>
                              {voiceConfig.teachingStyle === style.title && (
                                <Check className="w-4 h-4 text-blue-600" />
                              )}
                            </div>
                            <p className="text-xs text-slate-500">
                              {style.desc}
                            </p>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 p-5 md:p-8 shadow-sm">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center text-orange-600">
                      <RefreshCw className="w-6 h-6" />
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-slate-900">
                        Calibration
                      </h2>
                      <p className="text-sm text-slate-500">
                        Reset your skill level if lessons are too easy or hard.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-orange-50/50 rounded-xl border border-orange-100">
                    <p className="text-sm text-orange-800 font-medium">
                      Resetting deletes your learning path history.
                    </p>
                    <button className="text-sm font-bold text-orange-700 bg-white border border-orange-200 px-4 py-2 rounded-lg hover:bg-orange-50 transition-colors shadow-sm">
                      Retake Assessment
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
