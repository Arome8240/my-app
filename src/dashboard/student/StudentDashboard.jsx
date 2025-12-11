import React from "react";
import StudentSidebar from "../../Component/StudentSidebar";
import { Calendar, BookOpen, ClipboardList, CheckCircle, Wallet } from "lucide-react";

export default function StudentDashboard() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <StudentSidebar />
      <div className="flex-2 p-8">
      <div className="max-w-8xl mx-auto">
        {/* Page Title */}
        <h1 className="text-4xl font-bold text-gray-800 mb-6">Student Dashboard</h1>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {/* Personal Timetable */}
          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition cursor-pointer border border-gray-200">
            <div className="flex items-center gap-4 mb-3">
              <div className="p-3 rounded-full bg-blue-100 text-blue-600">
                <Calendar size={28} />
              </div>
              <h2 className="text-xl font-semibold text-gray-800">Personal Timetable</h2>
            </div>
            <p className="text-gray-600 text-sm">View your daily and weekly class schedules with time, subjects, and instructors.</p>
          </div>

          {/* Grades & Results */}
          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition cursor-pointer border border-gray-200">
            <div className="flex items-center gap-4 mb-3">
              <div className="p-3 rounded-full bg-green-100 text-green-600">
                <BookOpen size={28} />
              </div>
              <h2 className="text-xl font-semibold text-gray-800">Grades & Results</h2>
            </div>
            <p className="text-gray-600 text-sm">Access your continuous assessment scores, exams, and final term results.</p>
          </div>

          {/* Assignment Submission */}
          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition cursor-pointer border border-gray-200">
            <div className="flex items-center gap-4 mb-3">
              <div className="p-3 rounded-full bg-purple-100 text-purple-600">
                <ClipboardList size={28} />
              </div>
              <h2 className="text-xl font-semibold text-gray-800">Assignment Submission</h2>
            </div>
            <p className="text-gray-600 text-sm">Submit assignments, track deadlines, and monitor teacher feedback.</p>
          </div>

          {/* Attendance Record */}
          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition cursor-pointer border border-gray-200">
            <div className="flex items-center gap-4 mb-3">
              <div className="p-3 rounded-full bg-yellow-100 text-yellow-600">
                <CheckCircle size={28} />
              </div>
              <h2 className="text-xl font-semibold text-gray-800">Attendance Record</h2>
            </div>
            <p className="text-gray-600 text-sm">Check your class attendance history and monitor absence trends.</p>
          </div>

          {/* Payment Status */}
          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition cursor-pointer border border-gray-200">
            <div className="flex items-center gap-4 mb-3">
              <div className="p-3 rounded-full bg-red-100 text-red-600">
                <Wallet size={28} />
              </div>
              <h2 className="text-xl font-semibold text-gray-800">Payment Status</h2>
            </div>
            <p className="text-gray-600 text-sm">Monitor fee payments, outstanding balances, and download receipts.</p>
          </div>

        </div>
      </div>
      </div>
    </div>
  );
}
