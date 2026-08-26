"use client";

import React, { useState } from "react";
import {
  Users,
  TrendingUp,
  AlertCircle,
  Search,
  ChevronRight,
  CheckCircle2,
  XCircle,
} from "lucide-react";

interface Student {
  id: string;
  name: string;
  rollNo: string;
  avgScore: number;
  examsCompleted: number;
  status: "Exceeding" | "On Track" | "Needs Attention";
}

const studentsData: Student[] = [
  {
    id: "1",
    name: "Alex Robinson",
    rollNo: "CS-101",
    avgScore: 79,
    examsCompleted: 4,
    status: "On Track",
  },
  {
    id: "2",
    name: "Ananya Sharma",
    rollNo: "CS-102",
    avgScore: 94,
    examsCompleted: 4,
    status: "Exceeding",
  },
  {
    id: "3",
    name: "David Chen",
    rollNo: "CS-103",
    avgScore: 48,
    examsCompleted: 3,
    status: "Needs Attention",
  },
  {
    id: "4",
    name: "Priya Patel",
    rollNo: "CS-104",
    avgScore: 88,
    examsCompleted: 4,
    status: "On Track",
  },
  {
    id: "5",
    name: "Rohan Verma",
    rollNo: "CS-105",
    avgScore: 35,
    examsCompleted: 2,
    status: "Needs Attention",
  },
];

export default function ClassroomView() {
  const [selectedClass, setSelectedClass] = useState(
    "Grade 11 - Computer Science",
  );
  const [searchQuery, setSearchQuery] = useState("");

  const filteredStudents = studentsData.filter(
    (s) =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.rollNo.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-6">
      {/* Header & Class Switcher */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Classroom Analytics
          </h1>
          <p className="text-sm text-gray-500 mt-0.5">
            Track student performance and identify learning gaps.
          </p>
        </div>
        <select
          value={selectedClass}
          onChange={(e) => setSelectedClass(e.target.value)}
          className="border border-gray-200 bg-white font-medium rounded-xl px-4 py-2 text-sm text-gray-700 outline-none focus:ring-2 focus:ring-orange-500/20"
        >
          <option>Grade 11 - Computer Science</option>
          <option>Grade 12 - Advanced Tech</option>
        </select>
      </div>

      {/* Analytics Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-gray-200/80 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
              Total Enrolled
            </span>
            <Users className="w-4 h-4 text-blue-500" />
          </div>
          <p className="text-3xl font-bold text-gray-900 mt-3">34</p>
          <span className="text-xs text-green-600 font-medium">
            100% active submissions
          </span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-gray-200/80 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
              Class Average
            </span>
            <TrendingUp className="w-4 h-4 text-green-500" />
          </div>
          <p className="text-3xl font-bold text-gray-900 mt-3">78.4%</p>
          <span className="text-xs text-green-600 font-medium">
            +4.2% from last term
          </span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-gray-200/80 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
              Needs Support
            </span>
            <AlertCircle className="w-4 h-4 text-orange-500" />
          </div>
          <p className="text-3xl font-bold text-gray-900 mt-3">2</p>
          <span className="text-xs text-orange-500 font-medium">
            Below 50% average threshold
          </span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-gray-200/80 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
              Exams Evaluated
            </span>
            <CheckCircle2 className="w-4 h-4 text-purple-500" />
          </div>
          <p className="text-3xl font-bold text-gray-900 mt-3">4 / 4</p>
          <span className="text-xs text-gray-400 font-medium">
            Mid-Term included
          </span>
        </div>
      </div>

      {/* Roster & Individual Performance Table */}
      <div className="bg-white rounded-2xl border border-gray-200/80 shadow-xs overflow-hidden">
        {/* Search Bar */}
        <div className="p-4 border-b border-gray-100 flex items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search student by name or roll number..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-orange-500/20"
            />
          </div>
        </div>

        {/* Student List */}
        <div className="divide-y divide-gray-100">
          {filteredStudents.map((student) => (
            <div
              key={student.id}
              className="p-4 flex items-center justify-between hover:bg-gray-50/80 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center font-bold text-xs text-gray-700">
                  {student.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-gray-900">
                    {student.name}
                  </h4>
                  <span className="text-xs text-gray-400">
                    {student.rollNo}
                  </span>
                </div>
              </div>

              {/* Progress Bar & Status */}
              <div className="flex items-center gap-8">
                <div className="w-48 hidden sm:block">
                  <div className="flex justify-between text-xs font-medium text-gray-600 mb-1">
                    <span>Average</span>
                    <span>{student.avgScore}%</span>
                  </div>
                  <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        student.avgScore >= 80
                          ? "bg-green-500"
                          : student.avgScore >= 60
                            ? "bg-blue-500"
                            : "bg-orange-500"
                      }`}
                      style={{ width: `${student.avgScore}%` }}
                    />
                  </div>
                </div>

                <span
                  className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                    student.status === "Exceeding"
                      ? "bg-green-50 text-green-700"
                      : student.status === "On Track"
                        ? "bg-blue-50 text-blue-700"
                        : "bg-orange-50 text-orange-700"
                  }`}
                >
                  {student.status}
                </span>

                <ChevronRight className="w-4 h-4 text-gray-400" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
