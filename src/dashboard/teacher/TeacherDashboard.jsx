import React from "react";
import TeacherSidebar from "../../Component/TeacherSidebar";

export default function TeacherDashboard() {
  return (
    <TeacherSidebar>
    <div className="p-6 w-full">

      {/* Page Title */}
      <h1 className="text-3xl font-bold mb-6 text-gray-800">👨‍🏫 Teacher Dashboard</h1>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Class Schedule */}
        <div className="lg:col-span-2 bg-white shadow rounded-xl p-6 border">
          <h2 className="text-xl font-semibold mb-4">📅 Class Schedule</h2>

          <div className="space-y-4">
            {[
              { time: "08:00 - 09:00 AM", subject: "Mathematics", class: "SS2A" },
              { time: "09:10 - 10:10 AM", subject: "Physics", class: "SS3B" },
              { time: "11:00 - 12:00 PM", subject: "Further Math", class: "SS2B" },
            ].map((item, i) => (
              <div key={i} className="p-4 bg-gray-50 rounded-lg border">
                <p className="text-sm text-gray-600">{item.time}</p>
                <h3 className="text-lg font-semibold">{item.subject}</h3>
                <p className="text-sm text-gray-700">Class: {item.class}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Student Performance Overview */}
        <div className="bg-white shadow rounded-xl p-6 border">
          <h2 className="text-xl font-semibold mb-4">📊 Student Performance</h2>

          <ul className="space-y-3">
            <li className="flex justify-between">
              <span>Overall Pass Rate</span>
              <span className="font-semibold text-green-600">82%</span>
            </li>
            <li className="flex justify-between">
              <span>Average Assignment Score</span>
              <span className="font-semibold text-blue-600">74%</span>
            </li>
            <li className="flex justify-between">
              <span>Improvement Trend</span>
              <span className="font-semibold text-yellow-600">+5%</span>
            </li>
          </ul>
        </div>

        {/* Assignment Quick Access */}
        <div className="bg-white shadow rounded-xl p-6 border">
          <h2 className="text-xl font-semibold mb-4">📝 Assignment Management</h2>

          <div className="space-y-3">
            <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
              Create Assignment
            </button>

            <button className="w-full bg-gray-100 border py-2 rounded-lg hover:bg-gray-200 transition">
              View Submitted Assignments
            </button>

            <button className="w-full bg-gray-100 border py-2 rounded-lg hover:bg-gray-200 transition">
              Grade Assignments
            </button>
          </div>
        </div>

        {/* Attendance Tracking */}
        <div className="bg-white shadow rounded-xl p-6 border">
          <h2 className="text-xl font-semibold mb-4">📘 Attendance Tracking</h2>

          <div className="space-y-3">
            <p>Today's Attendance</p>
            <div className="flex justify-between">
              <span>Present</span>
              <span className="font-semibold text-green-600">88%</span>
            </div>
            <div className="flex justify-between">
              <span>Absent</span>
              <span className="font-semibold text-red-600">12%</span>
            </div>

            <button className="w-full mt-3 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition">
              Mark Attendance
            </button>
          </div>
        </div>

        {/* Grade Submission Status */}
        <div className="bg-white shadow rounded-xl p-6 border">
          <h2 className="text-xl font-semibold mb-4">📑 Grade Submission</h2>

          <ul className="space-y-3">
            <li className="flex justify-between">
              <span>Mathematics</span>
              <span className="text-green-600 font-semibold">Submitted</span>
            </li>
            <li className="flex justify-between">
              <span>Physics</span>
              <span className="text-yellow-600 font-semibold">Pending</span>
            </li>
            <li className="flex justify-between">
              <span>Further Math</span>
              <span className="text-red-600 font-semibold">Not Started</span>
            </li>
          </ul>
        </div>

        {/* Library & CBT Quick Access */}
        <div className="bg-white shadow rounded-xl p-6 border lg:col-span-3">
          <h2 className="text-xl font-semibold mb-4">📚 Library & CBT Access</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button className="bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition">
              📕 Library Portal
            </button>
            <button className="bg-teal-600 text-white py-3 rounded-lg hover:bg-teal-700 transition">
              💻 CBT (Computer Based Test)
            </button>
            <button className="bg-gray-700 text-white py-3 rounded-lg hover:bg-gray-800 transition">
              📂 Teaching Resources
            </button>
          </div>
        </div>

      </div>
    </div>
    </TeacherSidebar>
  );
}
