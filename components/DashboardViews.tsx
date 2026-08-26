import React from "react";
import ClassroomView from "./ClassroomView";

// Export the analytics component as ClassroomView
export { ClassroomView };

export function HomeView() {
  return (
    <div className="p-8 max-w-5xl">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Welcome back 👋</h1>
      <p className="text-gray-500 mb-6">
        Here is an overview of your recent evaluation activity.
      </p>

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-xs">
          <span className="text-sm font-medium text-gray-400">
            Total Exams Evaluated
          </span>
          <p className="text-3xl font-bold text-gray-900 mt-2">128</p>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-xs">
          <span className="text-sm font-medium text-gray-400">
            Class Average
          </span>
          <p className="text-3xl font-bold text-green-600 mt-2">78.4%</p>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-xs">
          <span className="text-sm font-medium text-gray-400">
            Pending Review
          </span>
          <p className="text-3xl font-bold text-orange-500 mt-2">3</p>
        </div>
      </div>
    </div>
  );
}

export function AssignmentsView() {
  return (
    <div className="p-8 max-w-5xl">
      <h1 className="text-2xl font-bold text-gray-900 mb-4">Assignments</h1>
      <p className="text-gray-500">
        Manage homework, lab assignments, and submission deadlines.
      </p>
    </div>
  );
}

export function LibraryView() {
  return (
    <div className="p-8 max-w-5xl">
      <h1 className="text-2xl font-bold text-gray-900 mb-4">My Library</h1>
      <p className="text-gray-500">
        Question banks, grading rubrics, and archived assessment sheets.
      </p>
    </div>
  );
}

export function SettingsView() {
  return (
    <div className="p-8 max-w-3xl">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">
        Account & Preferences
      </h1>
      <div className="space-y-4">
        <div className="bg-white p-4 rounded-xl border border-gray-200">
          <h4 className="font-semibold text-gray-800">API Model Provider</h4>
          <p className="text-xs text-gray-400">
            Currently using Gemini 3.6 Flash
          </p>
        </div>
      </div>
    </div>
  );
}
