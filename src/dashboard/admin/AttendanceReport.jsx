import React, { useState } from "react";
import SidebarLayout from "../../Component/Sidebar";

import {
  CalendarRange,
  Users,
  FileDown,
  Filter,
  TableProperties,
} from "lucide-react";

const AttendanceReport = () => {
  const [classroom, setClassroom] = useState("");
  const [student, setStudent] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  const reportData = [
    { date: "2025-02-02", student: "James Musa", status: "Present", time: "08:03 AM" },
    { date: "2025-02-02", student: "Grace Uche", status: "Absent", time: "---" },
    { date: "2025-02-02", student: "Daniel Peter", status: "Late", time: "08:20 AM" },
    { date: "2025-02-03", student: "Sarah Ibrahim", status: "Present", time: "07:55 AM" },
  ];

  const badgeColor = (status) => {
    switch (status.toLowerCase()) {
      case "present":
        return "bg-green-100 text-green-600";
      case "absent":
        return "bg-red-100 text-red-600";
      case "late":
        return "bg-yellow-100 text-yellow-600";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <SidebarLayout>
      <div className="p-6 space-y-6">

        {/* PAGE HEADER */}
        <div className="flex items-center justify-between flex-wrap gap-4">
          <h1 className="text-2xl font-semibold flex items-center gap-2">
            <TableProperties className="w-7 h-7 text-blue-600" />
            Attendance Report
          </h1>

          <div className="flex gap-3">
            <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
              <FileDown className="w-4 h-4" /> Export CSV
            </button>
            <button className="flex items-center gap-2 bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-900">
              <FileDown className="w-4 h-4" /> Export PDF
            </button>
          </div>
        </div>

        {/* FILTER SECTION */}
        <div className="bg-white p-5 rounded-xl shadow-sm">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Filter className="w-5 h-5 text-green-600" />
            Filter Attendance
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

            <div>
              <label className="text-sm text-gray-500">Class</label>
              <select
                className="w-full border p-3 rounded-lg mt-1"
                value={classroom}
                onChange={(e) => setClassroom(e.target.value)}
              >
                <option value="">All Classes</option>
                <option>JSS 1A</option>
                <option>JSS 1B</option>
                <option>SS1 Science</option>
              </select>
            </div>

            <div>
              <label className="text-sm text-gray-500">Student (Optional)</label>
              <select
                className="w-full border p-3 rounded-lg mt-1"
                value={student}
                onChange={(e) => setStudent(e.target.value)}
              >
                <option value="">All Students</option>
                <option>James Musa</option>
                <option>Grace Uche</option>
                <option>Daniel Peter</option>
              </select>
            </div>

            <div>
              <label className="text-sm text-gray-500">From Date</label>
              <input
                type="date"
                className="w-full border p-3 rounded-lg mt-1"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
              />
            </div>

            <div>
              <label className="text-sm text-gray-500">To Date</label>
              <input
                type="date"
                className="w-full border p-3 rounded-lg mt-1"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* SUMMARY CARDS */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

          <div className="p-5 bg-blue-300 rounded-xl shadow">
            <p className="text-sm text-gray-500">Total Students</p>
            <p className="text-2xl font-bold mt-1">124</p>
          </div>

          <div className="p-5 bg-green-300 rounded-xl shadow">
            <p className="text-sm text-gray-500">Present</p>
            <p className="text-2xl font-bold text-green-600 mt-1">98</p>
          </div>

          <div className="p-5 bg-red-300 rounded-xl shadow">
            <p className="text-sm text-gray-500">Absent</p>
            <p className="text-2xl font-bold text-red-600 mt-1">16</p>
          </div>

          <div className="p-5 bg-yellow-200 rounded-xl shadow">
            <p className="text-sm text-gray-500">Late</p>
            <p className="text-2xl font-bold text-yellow-600 mt-1">10</p>
          </div>

        </div>

        {/* REPORT TABLE */}
        <div className="bg-white p-6 rounded-xl shadow-sm">

          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Users className="w-5 h-5 text-blue-600" />
            Attendance Records
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-100 text-left">
                  <th className="p-3 border">Date</th>
                  <th className="p-3 border">Student</th>
                  <th className="p-3 border">Status</th>
                  <th className="p-3 border">Marked Time</th>
                </tr>
              </thead>

              <tbody>
                {reportData.map((row, i) => (
                  <tr key={i} className="border-b">
                    <td className="p-3 border">{row.date}</td>
                    <td className="p-3 border">{row.student}</td>
                    <td className="p-3 border">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-semibold ${badgeColor(
                          row.status
                        )}`}>
                        {row.status}
                      </span>
                    </td>
                    <td className="p-3 border">{row.time}</td>
                  </tr>
                ))}
              </tbody>

            </table>
          </div>

        </div>
      </div>
    </SidebarLayout>
  );
};

export default AttendanceReport;
