import React from "react";
import SidebarLayout from "../../Component/StudentSidebar";


export default function StudentGrades() {
    const results = [
        { subject: "Mathematics", ca: 25, exam: 60, total: 85, grade: "A" },
        { subject: "English", ca: 20, exam: 55, total: 75, grade: "B" },
        { subject: "Physics", ca: 18, exam: 50, total: 68, grade: "C" },
    ];


    return (
        <SidebarLayout>
        <div className="min-h-screen bg-gray-100 p-6">
            <div className="max-w-8xl mx-auto bg-white p-6 rounded-2xl shadow">
                <h1 className="text-3xl font-bold text-gray-800 mb-6">Grades & Results</h1>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border rounded-xl">
                        <thead className="bg-gray-200 text-gray-700">
                            <tr>
                                <th className="p-3">Subject</th>
                                <th className="p-3">CA (40%)</th>
                                <th className="p-3">Exam (60%)</th>
                                <th className="p-3">Total</th>
                                <th className="p-3">Grade</th>
                            </tr>
                        </thead>
                        <tbody>
                            {results.map((r, i) => (
                                <tr key={i} className="border-t hover:bg-gray-50">
                                    <td className="p-3 font-medium">{r.subject}</td>
                                    <td className="p-3">{r.ca}</td>
                                    <td className="p-3">{r.exam}</td>
                                    <td className="p-3 font-semibold">{r.total}</td>
                                    <td className={`p-3 font-bold ${r.grade === "A" ? "text-green-600" : r.grade === "B" ? "text-blue-600" : "text-yellow-600"}`}>{r.grade}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
        </SidebarLayout>
    );
}