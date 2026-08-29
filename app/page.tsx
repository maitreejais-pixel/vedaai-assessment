"use client";

import { useState } from "react";
import {
  Bell,
  ChevronDown,
  CircleHelp,
  Menu,
  Settings,
  Sparkles,
  Home as HomeIcon,
  GraduationCap,
  FileText,
  CheckSquare,
  BookOpen,
} from "lucide-react";
import UploadScreen from "@/components/UploadScreen";
import ResultsScreen from "@/components/ResultsScreen";
import {
  HomeView,
  ClassroomView,
  AssignmentsView,
  LibraryView,
  SettingsView,
} from "@/components/DashboardViews";
import type { AnalysisResult, PageImage } from "@/lib/types";
type NavTab =
  | "home"
  | "classroom"
  | "assignments"
  | "exams"
  | "library"
  | "settings";

export default function Home() {
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [answerPages, setAnswerPages] = useState<PageImage[]>([]);
  const [activeTab, setActiveTab] = useState<NavTab>("home");

  const topNavItems = [
    { id: "home", label: "Home", icon: HomeIcon },
    { id: "classroom", label: "My Classroom", icon: GraduationCap },
    { id: "assignments", label: "Assignments", icon: FileText },
    { id: "exams", label: "Exams", icon: CheckSquare },
    { id: "library", label: "My Library", icon: BookOpen },
  ];

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="logo">
          <span className="logoMark">V</span> VedaAI
          <Menu size={12} style={{ marginLeft: "auto", color: "#aaa" }} />
        </div>

        <button className="tool">
          <Sparkles
            size={12}
            style={{ verticalAlign: "-2px", marginRight: 5 }}
          />
          AI Teacher’s Toolkit
        </button>

        {/* Nav items now switch views dynamically */}
        <nav className="nav">
          {topNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as NavTab)}
                className={`navItem ${isActive ? "active" : ""}`}
              >
                <Icon size={14} style={{ marginRight: 8 }} />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Settings button sits directly above the school badge */}
        <button
          onClick={() => setActiveTab("settings")}
          className={`navItem ${activeTab === "settings" ? "active" : ""}`}
          style={{ marginTop: "auto", marginBottom: "8px" }}
        >
          <Settings size={13} style={{ marginRight: 8 }} />
          Settings
        </button>

        <div className="school">
          <b>Delhi Public School</b>
          <br />
          <span>New Delhi</span>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="crumb">
            ← <span style={{ textTransform: "capitalize" }}>{activeTab}</span>
          </div>
          <div className="profile">
            <CircleHelp size={14} />
            <Bell size={14} />
            <Sparkles size={14} />
            <span className="avatar">M</span>
            <b>Maitree Jaiswal</b>
            <ChevronDown size={12} />
          </div>
        </header>

        {/* Renders content based on which tab you click */}
        {activeTab === "home" && (
          <HomeView onStartAssessment={() => setActiveTab("exams")} />
        )}
        {activeTab === "classroom" && <ClassroomView />}
        {activeTab === "assignments" && <AssignmentsView />}
        {activeTab === "library" && <LibraryView />}
        {activeTab === "settings" && <SettingsView />}

        {/* Shows upload/evaluation workflow when Exams is selected */}
        {activeTab === "exams" &&
          (!result ? (
            <UploadScreen
              onComplete={(r, _q, a) => {
                setResult(r);
                setAnswerPages(a);
              }}
            />
          ) : (
            <ResultsScreen result={result} answerPages={answerPages} />
          ))}
      </main>
    </div>
  );
}
