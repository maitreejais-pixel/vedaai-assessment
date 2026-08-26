"use client";

import React from "react";
import {
  Home,
  GraduationCap,
  FileText,
  CheckSquare,
  BookOpen,
  Settings,
  Sparkles,
} from "lucide-react";

export type NavTab =
  | "home"
  | "classroom"
  | "assignments"
  | "exams"
  | "library"
  | "settings";

interface SidebarProps {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
}

export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const topNavItems = [
    { id: "home", label: "Home", icon: Home },
    { id: "classroom", label: "My Classroom", icon: GraduationCap },
    { id: "assignments", label: "Assignments", icon: FileText },
    { id: "exams", label: "Exams", icon: CheckSquare },
    { id: "library", label: "My Library", icon: BookOpen },
  ];

  return (
    <aside className="w-64 h-screen bg-white border-r border-gray-200 flex flex-col justify-between p-4">
      {/* Top Section */}
      <div className="flex flex-col gap-6">
        {/* Brand Header */}
        <div className="flex items-center gap-2 px-2">
          <div className="bg-black text-white font-bold p-1.5 rounded-lg">
            V
          </div>
          <span className="font-bold text-xl text-gray-900">VedaAI</span>
        </div>

        {/* Action Button */}
        <button className="flex items-center justify-center gap-2 border border-orange-200 bg-orange-50/50 hover:bg-orange-100/50 text-orange-700 font-medium py-2 px-4 rounded-full transition-colors text-sm">
          <Sparkles className="w-4 h-4 text-orange-500" />
          <span>AI Teacher's Toolkit</span>
        </button>

        {/* Main Navigation */}
        <nav className="flex flex-col gap-1">
          {topNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as NavTab)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-sm transition-colors text-left ${
                  isActive
                    ? "bg-gray-100 text-gray-900 font-semibold"
                    : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                }`}
              >
                <Icon
                  className={`w-4 h-4 ${isActive ? "text-gray-900" : "text-gray-400"}`}
                />
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Section: Settings & School Profile */}
      <div className="flex flex-col gap-3 pt-4 border-t border-gray-100">
        <button
          onClick={() => setActiveTab("settings")}
          className={`flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-sm transition-colors text-left ${
            activeTab === "settings"
              ? "bg-gray-100 text-gray-900 font-semibold"
              : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
          }`}
        >
          <Settings
            className={`w-4 h-4 ${activeTab === "settings" ? "text-gray-900" : "text-gray-400"}`}
          />
          Settings
        </button>

        {/* School Footer Badge */}
        <div className="flex items-center gap-3 p-2 bg-gray-50 rounded-xl">
          <div className="w-8 h-8 rounded-full bg-black text-white flex items-center bg-gray-900 justify-center font-bold text-xs">
            N
          </div>
          <div className="flex flex-col overflow-hidden">
            <span className="text-xs font-semibold text-gray-800 truncate">
              Bokaro Steel City
            </span>
            <span className="text-[10px] text-gray-400 truncate">
              DPS School Branch
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}
