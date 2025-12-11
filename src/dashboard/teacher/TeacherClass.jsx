import React, { useState } from "react";
import TeacherSidebar from "../../Component/TeacherSidebar";

export default function TeacherClassSchedule() {
  const [selectedDay, setSelectedDay] = useState("Monday");

  const schedule = {
    Monday: [
      { time: "08:00 - 09:00 AM", subject: "Mathematics", class: "SS2A", room: "Room 12" },
      { time: "10:00 - 11:00 AM", subject: "Physics", class: "SS3B", room: "Lab 2" },
    ],
    Tuesday: [
      { time: "09:00 - 10:00 AM", subject: "Further Math", class: "SS2B", room: "Room 15" },
      { time: "11:00 - 12:00 PM", subject: "Mathematics", class: "SS1C", room: "Room 10" },
    ],
    Wednesday: [
      { time: "08:00 - 09:00 AM", subject: "Physics", class: "SS3A", room: "Lab 3" },
      { time: "12:00 - 01:00 PM", subject: "Mathematics", class: "SS2A", room: "Room 05" },
    ],
    Thursday: [
      { time: "09:00 - 10:00 AM", subject: "Further Math", class: "SS2B", room: "Room 14" },
      { time: "01:00 - 02:00 PM", subject: "Physics", class: "SS3B", room: "Lab 1" },
    ],
    Friday: [
      { time: "08:00 - 09:00 AM", subject: "Mathematics", class: "SS1A", room: "Room 09" },
      { time: "10:00 - 11:00 AM", subject: "Further Math", class: "SS2C", room: "Room 18" },
    ],
  };

  return (
    <TeacherSidebar>
    <div className="p-6 w-full">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">📅 Class Schedule</h1>

      {/* Day Selector */}
      <div className="flex gap-3 mb-6 overflow-x-auto pb-2">
        {Object.keys(schedule).map((day) => (
          <button
            key={day}
            onClick={() => setSelectedDay(day)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
              selectedDay === day
                ? "bg-blue-600 text-white shadow"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {day}
          </button>
        ))}
      </div>

      {/* Daily Schedule */}
      <div className="space-y-4">
        {schedule[selectedDay].map((classItem, index) => (
          <div
            key={index}
            className="p-5 bg-white border rounded-xl shadow-sm hover:shadow-md transition"
          >
            <p className="text-sm text-gray-500">{classItem.time}</p>

            <h3 className="text-lg font-semibold">{classItem.subject}</h3>

            <p className="text-sm text-gray-700">
              Class: <span className="font-medium">{classItem.class}</span>
            </p>

            <p className="text-sm text-gray-600">
              Room: <span className="font-medium">{classItem.room}</span>
            </p>
          </div>
        ))}
      </div>
    </div>
    </TeacherSidebar>
  );
}
