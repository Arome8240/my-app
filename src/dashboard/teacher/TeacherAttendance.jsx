
import TeacherSidebar from "../../Component/TeacherSidebar";

import React, { useState } from "react";
import { Calendar, CheckCircle, XCircle, Clock } from "lucide-react";

export default function DailyAttendance() {
  const [selectedClass, setSelectedClass] = useState("");
  const [date, setDate] = useState("");
  const [attendance, setAttendance] = useState({});

  const students = [
    { id: "STU001", name: "John Michael" },
    { id: "STU002", name: "Sarah David" },
    { id: "STU003", name: "Emmanuel John" },
    { id: "STU004", name: "Aisha Bello" },
    { id: "STU005", name: "Grace Adams" },
  ];

  // Change attendance for one student
  const updateAttendance = (studentId, status) => {
    setAttendance((prev) => ({ ...prev, [studentId]: status }));
  };

  // Bulk actions
  const markAll = (status) => {
    const updated = {};
    students.forEach((s) => (updated[s.id] = status));
    setAttendance(updated);
  };

  return (
    <TeacherSidebar>
    <div className="p-6">

      {/* Page Header */}
      <div className="flex items-center gap-3 mb-6">
        <Calendar className="text-blue-600" size={28} />
        <h1 className="text-2xl font-bold text-gray-700">Daily Attendance Marking</h1>
      </div>

      {/* Selection Box */}
      <div className="bg-white shadow p-6 rounded-xl max-w-8xl mb-6">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">Select Class & Date</h2>

        <div className="grid md:grid-cols-2 gap-4">
          {/* Class */}
          <div>
            <label className="text-sm font-medium text-gray-600">Class</label>
            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="w-full mt-1 p-3 border bg-gray-50 rounded-lg"
            >
              <option value="">Select Class</option>
              <option>JSS1</option>
              <option>JSS2</option>
              <option>SS1</option>
              <option>SS2</option>
            </select>
          </div>

          {/* Date */}
          <div>
            <label className="text-sm font-medium text-gray-600">Date</label>
            <input
              type="date"
              className="w-full mt-1 p-3 border bg-gray-50 rounded-lg"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Bulk Action Buttons */}
      {selectedClass && date && (
        <div className="flex gap-4 mb-4">
          <button
            onClick={() => markAll("present")}
            className="px-5 py-2 bg-green-600 text-white rounded-lg shadow hover:bg-green-700"
          >
            Mark All Present
          </button>

          <button
            onClick={() => markAll("absent")}
            className="px-5 py-2 bg-red-600 text-white rounded-lg shadow hover:bg-red-700"
          >
            Mark All Absent
          </button>
        </div>
      )}

      {/* Students Table */}
      {selectedClass && date && (
        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-lg font-semibold text-gray-700 mb-3">
            Students List
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full border">
              <thead className="bg-gray-100">
                <tr>
                  <th className="border px-3 py-2 text-left">Student Name</th>
                  <th className="border px-3 py-2 text-center">Present</th>
                  <th className="border px-3 py-2 text-center">Absent</th>
                  <th className="border px-3 py-2 text-center">Late</th>
                </tr>
              </thead>

              <tbody>
                {students.map((student) => (
                  <tr key={student.id} className="hover:bg-gray-50">
                    <td className="border px-4 py-2">{student.name}</td>

                    {/* Present Button */}
                    <td className="border px-4 py-2 text-center">
                      <button
                        onClick={() => updateAttendance(student.id, "present")}
                        className={`p-2 rounded-lg ${
                          attendance[student.id] === "present"
                            ? "bg-green-600 text-white"
                            : "bg-green-100 text-green-700"
                        }`}
                      >
                        <CheckCircle size={20} />
                      </button>
                    </td>

                    {/* Absent Button */}
                    <td className="border px-4 py-2 text-center">
                      <button
                        onClick={() => updateAttendance(student.id, "absent")}
                        className={`p-2 rounded-lg ${
                          attendance[student.id] === "absent"
                            ? "bg-red-600 text-white"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        <XCircle size={20} />
                      </button>
                    </td>

                    {/* Late Button */}
                    <td className="border px-4 py-2 text-center">
                      <button
                        onClick={() => updateAttendance(student.id, "late")}
                        className={`p-2 rounded-lg ${
                          attendance[student.id] === "late"
                            ? "bg-yellow-600 text-white"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        <Clock size={20} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Save Button */}
          <div className="mt-6 flex justify-end">
            <button className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700">
              Save Attendance
            </button>
          </div>
        </div>
      )}
    </div>
    </TeacherSidebar>
  );
}
