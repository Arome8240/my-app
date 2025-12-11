import TeacherSidebar from "../../Component/TeacherSidebar"; 

import React, { useState } from "react";
import { Upload, FileText, Clock, CheckCircle, Download } from "lucide-react";

export default function AssignmentManagement() {
  const [selectedFile, setSelectedFile] = useState(null);

  const assignments = [
    {
      id: 1,
      subject: "Mathematics",
      title: "Algebra Worksheet",
      dueDate: "2025-01-28",
      status: "Pending",
      material: "algebra_worksheet.pdf",
    },
    {
      id: 2,
      subject: "English",
      title: "Essay on Climate Change",
      dueDate: "2025-01-25",
      status: "Submitted",
      material: "essay_instruction.pdf",
    },
    {
      id: 3,
      subject: "Physics",
      title: "Laws of Motion Assignment",
      dueDate: "2025-01-30",
      status: "Pending",
      material: "motion_notes.pdf",
    },
  ];

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  return (
    <TeacherSidebar>
    <div className="p-6">
      {/* Header */}
      <h1 className="text-2xl font-bold mb-6">Assignment Management</h1>

      {/* Assignment List */}
      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="text-xl font-semibold mb-4">Your Assignments</h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b bg-gray-100">
                <th className="p-3">Subject</th>
                <th className="p-3">Title</th>
                <th className="p-3">Due Date</th>
                <th className="p-3">Material</th>
                <th className="p-3">Status</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>

            <tbody>
              {assignments.map((a) => (
                <tr key={a.id} className="border-b hover:bg-gray-50">
                  <td className="p-3">{a.subject}</td>
                  <td className="p-3">{a.title}</td>
                  <td className="p-3 flex items-center gap-2">
                    <Clock size={16} />
                    {a.dueDate}
                  </td>
                  <td className="p-3">
                    <button className="flex items-center gap-2 text-blue-600 hover:underline">
                      <Download size={16} />
                      {a.material}
                    </button>
                  </td>
                  <td className="p-3">
                    {a.status === "Submitted" ? (
                      <span className="flex items-center text-green-600 font-medium gap-2">
                        <CheckCircle size={16} /> Submitted
                      </span>
                    ) : (
                      <span className="text-red-600 font-medium">Pending</span>
                    )}
                  </td>

                  <td className="p-3">
                    {a.status === "Pending" && (
                      <button className="px-4 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm">
                        Submit
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Submit Assignment Section */}
      <div className="bg-white rounded-xl shadow p-6 mt-8">
        <h2 className="text-xl font-semibold mb-4">Submit Assignment</h2>

        <div className="flex flex-col md:flex-row items-center gap-4">
          <input
            type="file"
            onChange={handleFileChange}
            className="border rounded-md p-2 w-full"
          />

          <button className="flex items-center gap-2 bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700">
            <Upload size={18} />
            Upload
          </button>
        </div>

        {selectedFile && (
          <p className="mt-3 text-gray-700">
            Selected File: <strong>{selectedFile.name}</strong>
          </p>
        )}
      </div>
    </div>
    </TeacherSidebar>
  );
}
