import React from "react";
import StudentSidebar from "../../Component/StudentSidebar";
export default function StudentAssignment() {
    const assignments = [
        { title: "Math Homework", due: "2025-02-20", status: "Pending" },
        { title: "English Essay", due: "2025-02-25", status: "Submitted" },
    ];


    return (
        <StudentSidebar>
        <div className="min-h-screen bg-gray-100 p-6">
            <div className="max-w-8xl mx-auto bg-white p-6 rounded-2xl shadow">
                <h1 className="text-3xl font-bold text-gray-800 mb-6">Assignment Submission</h1>


                <div className="space-y-4">
                    {assignments.map((a, i) => (
                        <div key={i} className="p-4 border rounded-xl shadow-sm bg-gray-50">
                            <h2 className="text-xl font-semibold">{a.title}</h2>
                            <p className="text-gray-600">Due: {a.due}</p>
                            <p className="mt-1 font-medium">Status: {a.status}</p>


                            <button className="mt-3 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400" disabled={a.status === "Submitted"}>
                                {a.status === "Submitted" ? "Already Submitted" : "Submit Assignment"}
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
        </StudentSidebar>
    );
}