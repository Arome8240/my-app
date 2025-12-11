import React, { useState } from "react";
import SidebarLayout from "../../Component/Sidebar";

import { Users, CheckCircle, Loader2, Calendar, ClipboardList } from "lucide-react";

export default function BulkEntry() {
  const [loading, setLoading] = useState(false);
  const [selectedClass, setSelectedClass] = useState("");
  const [date, setDate] = useState("");

  const students = [
    { id: 1, name: "James Musa" },
    { id: 2, name: "Grace Uche" },
    { id: 3, name: "Daniel Peter" },
    { id: 4, name: "Sarah Ibrahim" },
  ];

  const [attendance, setAttendance] = useState(
    students.map((s) => ({ ...s, status: "Present" }))
  );

  const updateStatus = (id, newStatus) => {
    setAttendance((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status: newStatus } : s))
    );
  };

  const markAll = (status) => {
    setAttendance((prev) => prev.map((s) => ({ ...s, status })));
  };

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      alert("Bulk attendance submitted successfully!");
      setLoading(false);
    }, 1500);
  };

  return (
    <SidebarLayout>
    <div className="p-6 space-y-6">

      {/* PAGE HEADER */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold flex items-center gap-2">
          <ClipboardList className="w-7 h-7 text-blue-600" />
          Bulk Attendance Entry
        </h1>
      </div>

      {/* FILTER CARD */}
      <div className="bg-white p-5 rounded-xl shadow-sm space-y-4">
        <h2 className="text-lg font-semibold flex items-center gap-2">
          <Users className="w-5 h-5 text-green-600" /> Select Class & Date
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          <div>
            <label className="text-sm text-gray-600">Select Class</label>
            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="w-full border p-3 rounded-lg mt-1"
            >
              <option value="">Choose Class</option>
              <option>JSS 1A</option>
              <option>JSS 1B</option>
              <option>SS1 Science</option>
            </select>
          </div>

          <div>
            <label className="text-sm text-gray-600">Select Date</label>
            <div className="flex items-center border p-3 rounded-lg mt-1">
              <Calendar className="w-5 h-5 text-gray-500 mr-2" />
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full outline-none"
              />
            </div>
          </div>

          <div className="flex items-end">
            <button
              onClick={() => markAll("Present")}
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
            >
              Mark All Present
            </button>
          </div>

        </div>
      </div>

      {/* BULK ENTRY TABLE */}
      <div className="bg-white p-6 rounded-xl shadow-sm">

        <h2 className="text-xl font-semibold mb-4">Students Attendance</h2>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-50 text-left border">
                <th className="p-3 border">#</th>
                <th className="p-3 border">Student Name</th>
                <th className="p-3 border">Status</th>
              </tr>
            </thead>

            <tbody>
              {attendance.map((s, i) => (
                <tr key={s.id} className="border-b">
                  <td className="p-3 border">{i + 1}</td>
                  <td className="p-3 border">{s.name}</td>
                  <td className="p-3 border">
                    <select
                      value={s.status}
                      onChange={(e) => updateStatus(s.id, e.target.value)}
                      className="border p-2 rounded-lg"
                    >
                      <option>Present</option>
                      <option>Absent</option>
                      <option>Late</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>

        {/* SUBMIT BUTTON */}
        <div className="mt-6 text-right">
          <button
            onClick={handleSubmit}
            disabled={loading || !selectedClass || !date}
            className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 flex items-center gap-2 disabled:bg-gray-300 ml-auto"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" /> Submitting...
              </>
            ) : (
              <>
                <CheckCircle className="w-5 h-5" /> Submit Attendance
              </>
            )}
          </button>
        </div>

      </div>
    </div>
    </SidebarLayout>
  );
}
