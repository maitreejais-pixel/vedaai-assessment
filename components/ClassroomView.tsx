"use client";

import React, { useMemo, useState } from "react";
import {
  Users,
  TrendingUp,
  AlertCircle,
  Search,
  ChevronRight,
  CheckCircle2,
  X,
  ArrowUpDown,
  BookOpen,
  Award,
  Target,
  Clock3,
} from "lucide-react";

interface Student {
  id: string;
  name: string;
  rollNo: string;
  avgScore: number;
  examsCompleted: number;
  status: "Exceeding" | "On Track" | "Needs Attention";
}

const classData = {
  "Grade 11 - Computer Science": {
    enrolled: 34,
    average: 78.4,
    previousAverage: 74.2,
    needsSupport: 2,
    examsEvaluated: "4 / 4",
    examLabel: "Mid-Term included",
  },
  "Grade 12 - Advanced Tech": {
    enrolled: 28,
    average: 82.7,
    previousAverage: 79.1,
    needsSupport: 1,
    examsEvaluated: "3 / 4",
    examLabel: "Final exam pending",
  },
};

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
    status: "Exceeding",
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

type Filter = "All" | "Exceeding" | "On Track" | "Needs Attention";
type SortOption = "score" | "name" | "exams";

const statusClass = (status: Student["status"]) =>
  status === "Exceeding"
    ? "exceeding"
    : status === "On Track"
      ? "on-track"
      : "needs-attention";

const barClass = (score: number) =>
  score >= 80 ? "high" : score >= 60 ? "mid" : "low";

export default function ClassroomView() {
  const [selectedClass, setSelectedClass] = useState(
    "Grade 11 - Computer Science",
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("All");
  const [sortBy, setSortBy] = useState<SortOption>("score");
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  const analytics = classData[selectedClass as keyof typeof classData];

  const filteredStudents = useMemo(() => {
    const result = studentsData.filter((student) => {
      const matchesSearch =
        student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.rollNo.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter = filter === "All" || student.status === filter;
      return matchesSearch && matchesFilter;
    });

    return [...result].sort((a, b) => {
      if (sortBy === "score") return b.avgScore - a.avgScore;
      if (sortBy === "name") return a.name.localeCompare(b.name);
      return b.examsCompleted - a.examsCompleted;
    });
  }, [searchQuery, filter, sortBy]);

  const improvement = (analytics.average - analytics.previousAverage).toFixed(
    1,
  );

  const getInitials = (name: string) =>
    name
      .split(" ")
      .map((n) => n[0])
      .join("");

  return (
    <>
      <div className="classroom-page">
        {/* Header */}
        <div className="classroom-header">
          <div>
            <div className="classroom-eyebrow">
              <span />
              <small>Classroom</small>
            </div>
            <h1>Classroom Analytics</h1>
            <p>Track student performance and identify learning gaps.</p>
          </div>

          <select
            className="classroom-select"
            value={selectedClass}
            onChange={(e) => {
              setSelectedClass(e.target.value);
              setSelectedStudent(null);
            }}
          >
            <option>Grade 11 - Computer Science</option>
            <option>Grade 12 - Advanced Tech</option>
          </select>
        </div>

        {/* Analytics Cards */}
        <div className="classroom-cards">
          <button
            onClick={() => setFilter("All")}
            className={`classroom-card ${filter === "All" ? "active" : ""}`}
          >
            <div className="classroom-card-top">
              <span>Total Enrolled</span>
              <div className="classroom-card-icon blue">
                <Users size={16} />
              </div>
            </div>
            <p className="classroom-card-value">{analytics.enrolled}</p>
            <span className="classroom-card-caption green">
              100% active submissions
            </span>
          </button>

          <button
            onClick={() => setFilter("Exceeding")}
            className="classroom-card"
          >
            <div className="classroom-card-top">
              <span>Class Average</span>
              <div className="classroom-card-icon green">
                <TrendingUp size={16} />
              </div>
            </div>
            <p className="classroom-card-value">{analytics.average}%</p>
            <span className="classroom-card-caption green">
              +{improvement}% from last term
            </span>
          </button>

          <button
            onClick={() => setFilter("Needs Attention")}
            className={`classroom-card ${filter === "Needs Attention" ? "active" : ""}`}
          >
            <div className="classroom-card-top">
              <span>Needs Support</span>
              <div className="classroom-card-icon orange">
                <AlertCircle size={16} />
              </div>
            </div>
            <p className="classroom-card-value">{analytics.needsSupport}</p>
            <span className="classroom-card-caption orange">
              Below 50% average threshold
            </span>
          </button>

          <button onClick={() => setSortBy("exams")} className="classroom-card">
            <div className="classroom-card-top">
              <span>Exams Evaluated</span>
              <div className="classroom-card-icon purple">
                <CheckCircle2 size={16} />
              </div>
            </div>
            <p className="classroom-card-value">{analytics.examsEvaluated}</p>
            <span className="classroom-card-caption muted">
              {analytics.examLabel}
            </span>
          </button>
        </div>

        {/* Student Table */}
        <div className="classroom-panel">
          <div className="classroom-toolbar">
            <div className="classroom-search">
              <Search size={14} />
              <input
                type="text"
                placeholder="Search student by name or roll number..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="classroom-toolbar-right">
              <div className="classroom-filter-group">
                {(
                  [
                    "All",
                    "Exceeding",
                    "On Track",
                    "Needs Attention",
                  ] as Filter[]
                ).map((item) => (
                  <button
                    key={item}
                    onClick={() => setFilter(item)}
                    className={filter === item ? "active" : ""}
                  >
                    {item}
                  </button>
                ))}
              </div>

              <button
                onClick={() =>
                  setSortBy(
                    sortBy === "score"
                      ? "name"
                      : sortBy === "name"
                        ? "exams"
                        : "score",
                  )
                }
                className="classroom-sort-btn"
                title="Change sorting"
              >
                <ArrowUpDown size={15} />
              </button>
            </div>
          </div>

          <div className="classroom-table-head">
            <span>Student</span>
            <span>Performance</span>
            <span>Exams</span>
            <span>Status</span>
            <span />
          </div>

          <div>
            {filteredStudents.length > 0 ? (
              filteredStudents.map((student) => (
                <button
                  key={student.id}
                  onClick={() => setSelectedStudent(student)}
                  className="classroom-row"
                >
                  <div className="classroom-row-student">
                    <div className="classroom-avatar">
                      {getInitials(student.name)}
                    </div>
                    <div>
                      <h4>{student.name}</h4>
                      <span>{student.rollNo}</span>
                    </div>
                  </div>

                  <div>
                    <div className="classroom-perf-top">
                      <span>{student.avgScore}%</span>
                      <span>average</span>
                    </div>
                    <div className="classroom-bar">
                      <div
                        className={`classroom-bar-fill ${barClass(student.avgScore)}`}
                        style={{ width: `${student.avgScore}%` }}
                      />
                    </div>
                  </div>

                  <div className="classroom-exams">
                    <strong>{student.examsCompleted}</strong> completed
                  </div>

                  <span
                    className={`classroom-status ${statusClass(student.status)}`}
                  >
                    {student.status}
                  </span>

                  <ChevronRight size={16} className="classroom-chevron" />
                </button>
              ))
            ) : (
              <div className="classroom-empty">
                <div className="classroom-empty-icon">
                  <Search size={18} />
                </div>
                <h3>No students found</h3>
                <p>Try changing your search or filter.</p>
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setFilter("All");
                  }}
                >
                  Clear filters
                </button>
              </div>
            )}
          </div>

          <div className="classroom-table-footer">
            <span>
              Showing {filteredStudents.length} of {studentsData.length}{" "}
              students
            </span>
            <span>
              Sorted by{" "}
              {sortBy === "score"
                ? "performance"
                : sortBy === "name"
                  ? "name"
                  : "exams completed"}
            </span>
          </div>
        </div>
      </div>

      {/* Student Detail Drawer */}
      {selectedStudent && (
        <div
          className="classroom-drawer-overlay"
          onClick={() => setSelectedStudent(null)}
        >
          <div
            className="classroom-drawer"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="classroom-drawer-header">
              <span>Student Profile</span>
              <button
                className="classroom-drawer-close"
                onClick={() => setSelectedStudent(null)}
              >
                <X size={16} />
              </button>
            </div>

            <div className="classroom-drawer-profile">
              <div className="classroom-drawer-avatar">
                {getInitials(selectedStudent.name)}
              </div>
              <div>
                <h2>{selectedStudent.name}</h2>
                <p>{selectedStudent.rollNo}</p>
                <span
                  className={`classroom-status ${statusClass(selectedStudent.status)}`}
                >
                  {selectedStudent.status}
                </span>
              </div>
            </div>

            <div className="classroom-drawer-score">
              <div className="classroom-drawer-score-top">
                <div>
                  <span>Overall average</span>
                  <p className="classroom-drawer-score-value">
                    {selectedStudent.avgScore}%
                  </p>
                </div>
                <div className="classroom-drawer-score-icon">
                  <Award size={18} />
                </div>
              </div>
              <div className="classroom-drawer-score-bar">
                <div
                  className={`classroom-bar-fill ${barClass(selectedStudent.avgScore)}`}
                  style={{
                    width: `${selectedStudent.avgScore}%`,
                    height: "100%",
                  }}
                />
              </div>
            </div>

            <div className="classroom-drawer-stats">
              <div className="classroom-drawer-stat">
                <BookOpen size={16} color="#755cff" />
                <p>{selectedStudent.examsCompleted}</p>
                <span>Exams completed</span>
              </div>
              <div className="classroom-drawer-stat">
                <Target size={16} color="#2e9b53" />
                <p>
                  {selectedStudent.avgScore >= 80
                    ? "High"
                    : selectedStudent.avgScore >= 60
                      ? "Stable"
                      : "Low"}
                </p>
                <span>Performance level</span>
              </div>
            </div>

            <div className="classroom-insight">
              <div className="classroom-insight-header">
                <div className="classroom-insight-icon">
                  <TrendingUp size={13} />
                </div>
                <h3>VedaAI Insight</h3>
              </div>
              <div className="classroom-insight-box">
                <p>
                  {selectedStudent.avgScore >= 80
                    ? `${selectedStudent.name} is consistently performing above the class threshold. Consider providing advanced or enrichment questions to maintain engagement.`
                    : selectedStudent.avgScore >= 60
                      ? `${selectedStudent.name} is currently on track. Focused feedback on incorrect answers could help improve consistency and move performance into the top range.`
                      : `${selectedStudent.name} may benefit from additional support. VedaAI recommends reviewing recent incorrect answers and identifying recurring topic-level gaps.`}
                </p>
              </div>
            </div>

            <div className="classroom-activity">
              <h3>Recent activity</h3>
              <div className="classroom-activity-item">
                <CheckCircle2 size={16} color="#2e9b53" />
                <div style={{ flex: 1 }}>
                  <p>Mid-Term Assessment evaluated</p>
                  <span>Recently</span>
                </div>
                <span className="classroom-activity-score">
                  {selectedStudent.avgScore}%
                </span>
              </div>
              <div className="classroom-activity-item">
                <Clock3 size={16} color="#aaaab1" />
                <div>
                  <p>{selectedStudent.examsCompleted} exams completed</p>
                  <span>This term</span>
                </div>
              </div>
            </div>

            <button
              className="classroom-drawer-done"
              onClick={() => setSelectedStudent(null)}
            >
              Done
            </button>
          </div>
        </div>
      )}
    </>
  );
}
