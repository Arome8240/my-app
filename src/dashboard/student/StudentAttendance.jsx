import React from "react";
import StudentSidebar from "../../Component/StudentSidebar";
export default function AttendanceRecord() {
    const attendance = [
        { date: "2025-02-10", status: "Present" },
        { date: "2025-02-11", status: "Absent" },
        { date: "2025-02-12", status: "Present" },
    ];


    return (
        <StudentSidebar>
        <div className="min-h-screen bg-gray-100 p-6">
            <div className="max-w-8xl mx-auto bg-white p-6 rounded-2xl shadow">
                <h1 className="text-3xl font-bold text-gray-800 mb-6">Attendance Record</h1>


                <table className="w-full border rounded-xl">
                    <thead className="bg-gray-200 text-gray-700 text-left">
                        <tr>
                            <th className="p-3">Date</th>
                            <th className="p-3">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {attendance.map((a, i) => (
                            <tr key={i} className="border-t hover:bg-gray-50">
                                <td className="p-3">{a.date}</td>
                                <td className={`p-3 font-medium ${a.status === "Present" ? "text-green-600" : "text-red-600"}`}>{a.status}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
        </StudentSidebar>
    );
}