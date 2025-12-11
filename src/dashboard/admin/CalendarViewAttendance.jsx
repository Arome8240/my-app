import React, { useState } from "react";
import SidebarLayout from "../../Component/Sidebar";

import { ChevronLeft, ChevronRight, CalendarDays } from "lucide-react";

const CalendarViewAttendance = () => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const monthName = currentMonth.toLocaleString("default", { month: "long" });
  const year = currentMonth.getFullYear();

  const daysInMonth = new Date(year, currentMonth.getMonth() + 1, 0).getDate();

  const changeMonth = (direction) => {
    const newMonth = new Date(currentMonth);
    newMonth.setMonth(currentMonth.getMonth() + direction);
    setCurrentMonth(newMonth);
  };

  // Dummy attendance dataset
  const sampleAttendance = {
    1: "present",
    2: "late",
    3: "absent",
    4: "present",
    6: "holiday",
    8: "present",
    10: "absent",
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "present":
        return "bg-green-500 text-white";
      case "absent":
        return "bg-red-500 text-white";
      case "late":
        return "bg-yellow-500 text-white";
      case "holiday":
        return "bg-blue-500 text-white";
      default:
        return "bg-gray-100 text-gray-500";
    }
  };

  return (
     <SidebarLayout>
    <div className="p-6 space-y-6">

      {/* PAGE HEADER */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold flex gap-2 items-center">
          <CalendarDays className="w-7 h-7 text-blue-600" />
          Calendar View — Attendance
        </h1>

        <div className="flex items-center gap-3">
          <button
            onClick={() => changeMonth(-1)}
            className="p-2 rounded-lg bg-gray-200 hover:bg-gray-300"
          >
            <ChevronLeft />
          </button>
          <p className="font-medium">
            {monthName} {year}
          </p>
          <button
            onClick={() => changeMonth(1)}
            className="p-2 rounded-lg bg-gray-200 hover:bg-gray-300"
          >
            <ChevronRight />
          </button>
        </div>
      </div>

      {/* FILTERS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <select className="p-3 rounded-lg border">
          <option>Select Class</option>
          <option>JSS 1A</option>
          <option>JSS 1B</option>
          <option>SS2 Science</option>
        </select>

        <select className="p-3 rounded-lg border">
          <option>Select Student (Optional)</option>
          <option>Aliyu Musa</option>
          <option>Susan Peter</option>
        </select>
      </div>

      {/* ATTENDANCE LEGEND */}
      <div className="flex flex-wrap gap-4 mt-2">
        <div className="flex items-center gap-2">
          <span className="w-4 h-4 bg-green-500"></span> Present
        </div>
        <div className="flex items-center gap-2">
          <span className="w-4 h-4 bg-red-500"></span> Absent
        </div>
        <div className="flex items-center gap-2">
          <span className="w-4 h-4 bg-yellow-500"></span> Late
        </div>
        <div className="flex items-center gap-2">
          <span className="w-4 h-4 bg-blue-500"></span> Holiday
        </div>
      </div>

      {/* CALENDAR GRID */}
      <div className="grid grid-cols-7 gap-3 bg-white p-6 rounded-xl shadow-sm">

        {/* Days header */}
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
          <p key={d} className="text-center text-sm font-medium text-gray-600">
            {d}
          </p>
        ))}

        {/* Calendar Days */}
        {[...Array(daysInMonth)].map((_, i) => {
          const day = i + 1;
          const status = sampleAttendance[day];

          return (
            <div
              key={i}
              className={`h-20 flex flex-col items-center justify-center rounded-lg border ${getStatusColor(
                status
              )}`}
            >
              <p className="font-semibold">{day}</p>
              <p className="text-xs capitalize">
                {status ? status : "—"}
              </p>
            </div>
          );
        })}
      </div>
    </div>
    </SidebarLayout>
  );
};

export default CalendarViewAttendance;
