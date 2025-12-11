import StudentSidebar from "../../Component/StudentSidebar";
import React, { useState } from "react";




export default function StudentTimetable() {
  const [activeTab, setActiveTab] = useState("daily");

  const dailySchedule = [
    {
      time: "08:00 AM - 09:00 AM",
      subject: "Mathematics",
      instructor: "Mr. Johnson",
      room: "Room 202",
    },
    {
      time: "09:00 AM - 10:00 AM",
      subject: "English Language",
      instructor: "Mrs. Smith",
      room: "Room 105",
    },
    {
      time: "11:00 AM - 12:00 PM",
      subject: "Physics",
      instructor: "Dr. Adewale",
      room: "Lab 2",
    },
  ];

  const weeklySchedule = {
    Monday: ["Math", "English", "Physics", "Biology"],
    Tuesday: ["Chemistry", "Math", "History", "Civic"],
    Wednesday: ["Physics", "English", "ICT", "PHE"],
    Thursday: ["Math", "Geography", "Biology", "Economics"],
    Friday: ["English", "Chemistry", "ICT", "Free Period"],
  };

  return (
    <StudentSidebar>
    <div className="p-6 w-full ">
      <h2 className="text-2xl font-bold mb-6">📅 Personal Timetable</h2>

      {/* Tabs */}
      <div className="flex space-x-4 border-b mb-6 ">
        <button
          className={`pb-2 px-4 ${
            activeTab === "daily"
              ? "border-b-2 border-blue-600 font-semibold"
              : "text-gray-500"
          }`}
          onClick={() => setActiveTab("daily")}
        >
          Daily View
        </button>
        <button
          className={`pb-2 px-4 ${
            activeTab === "weekly"
              ? "border-b-2 border-blue-600 font-semibold"
              : "text-gray-500"
          }`}
          onClick={() => setActiveTab("weekly")}
        >
          Weekly View
        </button>
      </div>

      {/* DAILY VIEW */}
      {activeTab === "daily" && (
        <div className="space-y-4">
          {dailySchedule.map((item, index) => (
            <div
              key={index}
              className="p-4 rounded-lg shadow bg-white border hover:bg-gray-50"
            >
              <p className="text-sm text-gray-500">{item.time}</p>
              <h3 className="text-lg font-semibold">{item.subject}</h3>
              <p className="text-sm">Instructor: {item.instructor}</p>
              <p className="text-sm text-gray-600">Room: {item.room}</p>
            </div>
          ))}
        </div>
      )}

      {/* WEEKLY VIEW */}
      {activeTab === "weekly" && (
        <div className="overflow-x-auto mt-6">
          <table className="w-full border-collapse border">
            <thead>
              <tr className="bg-blue-600 text-white">
                <th className="p-3 border">Day</th>
                <th className="p-3 border">Period 1</th>
                <th className="p-3 border">Period 2</th>
                <th className="p-3 border">Period 3</th>
                <th className="p-3 border">Period 4</th>
              </tr>
            </thead>

            <tbody>
              {Object.entries(weeklySchedule).map(([day, classes], i) => (
                <tr key={i} className="text-center">
                  <td className="border p-3 font-semibold bg-gray-50">{day}</td>
                  {classes.map((subject, idx) => (
                    <td key={idx} className="border p-3">
                      {subject}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
    </StudentSidebar>
  );
}
