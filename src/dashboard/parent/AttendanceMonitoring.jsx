import React from "react";
import ParentSidebar from "../../Component/ParentSidebar";

const ParentAttendance = () => {
  const attendance = [
    { date: "2025-10-01", status: "Present" },
    { date: "2025-10-02", status: "Absent" },
    { date: "2025-10-03", status: "Present" },
    { date: "2025-10-04", status: "Present" },
  ];

  return (
    <ParentSidebar>
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Attendance Monitoring</h1>

      <div className="bg-white p-5 shadow rounded-xl">
        <h3 className="text-lg font-semibold mb-4">Attendance Log</h3>

        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-blue-50">
              <th className="p-3 text-left">Date</th>
              <th className="p-3 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {attendance.map((item, i) => (
              <tr key={i} className="border-b hover:bg-gray-50">
                <td className="p-3">{item.date}</td>
                <td
                  className={`p-3 font-semibold ${
                    item.status === "Present"
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {item.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
    </ParentSidebar>
  );
};

export default ParentAttendance;
