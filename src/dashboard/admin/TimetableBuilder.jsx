import React, { useState } from "react";
import SidebarLayout from "../../Component/Sidebar";

import { Calendar, Save, Plus } from "lucide-react";

export default function TimetableBuilder() {
  const classes = ["JSS1", "JSS2", "JSS3", "SS1", "SS2", "SS3"];
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  const periods = ["08:00 - 09:00", "09:00 - 10:00", "10:00 - 11:00", "11:00 - 12:00", "12:00 - 01:00"];

  const subjects = ["Mathematics", "English", "Physics", "Chemistry", "Biology", "Civic", "Economics"];
  const teachers = ["Mr. John", "Mrs. Mary", "Mr. David", "Mrs. Grace", "Mr. Musa"];

  const [selectedClass, setSelectedClass] = useState("");
  const [timetable, setTimetable] = useState({});

  const handleCellClick = (day, period) => {
    const subject = prompt("Enter Subject:");
    if (!subject) return;

    const teacher = prompt("Enter Teacher:");
    if (!teacher) return;

    setTimetable({
      ...timetable,
      [`${day}-${period}`]: { subject, teacher }
    });
  };

  const handleSave = () => {
    alert("Timetable Saved Successfully!");
    console.log("Final Timetable:", timetable);
  };

  return (
    <SidebarLayout>
    <div className="p-6">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold text-gray-700 flex items-center gap-2">
          <Calendar /> Timetable Builder
        </h1>
      </div>

      {/* SELECT CLASS */}
      <div className="max-w-sm">
        <label className="block text-gray-700 font-medium mb-2">Select Class</label>
        <select
          value={selectedClass}
          onChange={(e) => setSelectedClass(e.target.value)}
          className="w-full border p-3 rounded-lg bg-white"
        >
          <option value="">Choose Class</option>
          {classes.map((cls) => (
            <option key={cls} value={cls}>
              {cls}
            </option>
          ))}
        </select>
      </div>

      {selectedClass && (
        <div className="mt-8 bg-white shadow rounded-lg p-6 overflow-x-auto">

          {/* TIMETABLE LABEL */}
          <h2 className="text-lg font-semibold text-gray-700 mb-4">
            Weekly Timetable - {selectedClass}
          </h2>

          {/* TIMETABLE GRID */}
          <table className="min-w-full border rounded-lg">
            <thead>
              <tr className="bg-gray-100">
                <th className="border px-4 py-3 text-left">Day / Period</th>
                {periods.map((period) => (
                  <th key={period} className="border px-4 py-3 text-center text-gray-600">
                    {period}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {days.map((day) => (
                <tr key={day} className="hover:bg-gray-50">
                  <td className="border px-4 py-3 font-medium text-gray-700">{day}</td>

                  {periods.map((period) => {
                    const cellKey = `${day}-${period}`;
                    const cell = timetable[cellKey];

                    return (
                      <td
                        key={period}
                        onClick={() => handleCellClick(day, period)}
                        className="border px-4 py-3 text-center cursor-pointer hover:bg-blue-50 transition"
                      >
                        {cell ? (
                          <div>
                            <p className="font-semibold text-blue-600">{cell.subject}</p>
                            <p className="text-gray-500 text-sm">{cell.teacher}</p>
                          </div>
                        ) : (
                          <span className="text-gray-300 flex flex-col items-center">
                            <Plus size={18} /> Add
                          </span>
                        )}
                      </td>
                    );
                  })}

                </tr>
              ))}
            </tbody>
          </table>

          {/* SAVE BUTTON */}
          <div className="mt-6 flex justify-end">
            <button
              onClick={handleSave}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg flex items-center gap-2 shadow"
            >
              <Save size={20} /> Save Timetable
            </button>
          </div>

        </div>
      )}
    </div>
    </SidebarLayout>
  );
}
