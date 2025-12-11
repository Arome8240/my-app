import SidebarLayout from "../../Component/Sidebar";

import React, { useState } from "react";
import { Plus, Search, Filter, MoreHorizontal, Calendar } from "lucide-react";

export default function ExamCreation() {
  const [showAddModal, setShowAddModal] = useState(false);

  const exams = [
    {
      title: "First Term Examination",
      classLevel: "JSS 2",
      term: "1st Term",
      date: "12 Nov 2025",
      status: "Scheduled",
    },
    {
      title: "Mid-Term Test",
      classLevel: "SS 1 Science",
      term: "2nd Term",
      date: "05 Feb 2025",
      status: "Completed",
    },
    {
      title: "Primary Weekly Test",
      classLevel: "Primary 5",
      term: "3rd Term",
      date: "26 Sept 2025",
      status: "Ongoing",
    },
  ];

  return (
    <SidebarLayout>
    <div className="p-6">

      {/* HEADER */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Exam Creation</h1>
          <p className="text-gray-500 text-sm">Create and manage exams for every class</p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700"
        >
          <Plus size={18} />
          Create Exam
        </button>
      </div>

      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <SummaryCard color="bg-blue-100" label="Total Exams" value="45" />
        <SummaryCard color="bg-green-100" label="Ongoing Exams" value="5" />
        <SummaryCard color="bg-amber-100" label="Completed Exams" value="32" />
      </div>

      {/* SEARCH & FILTER */}
      <div className="flex flex-col md:flex-row items-center gap-3 mb-6">
        <div className="flex items-center bg-white rounded-lg shadow-sm border px-3 py-2 w-full md:w-1/2">
          <Search size={18} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search exam by title..."
            className="ml-2 w-full focus:outline-none"
          />
        </div>

        <button className="flex items-center gap-2 px-4 py-2 border rounded-lg bg-white shadow-sm hover:bg-gray-50">
          <Filter size={18} />
          Filter
        </button>
      </div>

      {/* EXAMS TABLE */}
      <div className="bg-white rounded-xl shadow-sm border">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-50 text-left">
              <th className="p-4 text-gray-600 text-sm font-medium">Exam Title</th>
              <th className="p-4 text-gray-600 text-sm font-medium">Class</th>
              <th className="p-4 text-gray-600 text-sm font-medium">Term</th>
              <th className="p-4 text-gray-600 text-sm font-medium">Date</th>
              <th className="p-4 text-gray-600 text-sm font-medium">Status</th>
              <th className="p-4 text-gray-600 text-sm font-medium text-right">Action</th>
            </tr>
          </thead>

          <tbody>
            {exams.map((exam, index) => (
              <tr key={index} className="border-t hover:bg-gray-50">
                <td className="p-4 font-medium text-gray-800">{exam.title}</td>
                <td className="p-4 text-gray-600">{exam.classLevel}</td>
                <td className="p-4 text-gray-700">{exam.term}</td>
                <td className="p-4 flex items-center gap-2 text-gray-700">
                  <Calendar size={16} className="text-gray-400" />
                  {exam.date}
                </td>
                <td className="p-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${
                      exam.status === "Completed"
                        ? "bg-green-100 text-green-600"
                        : exam.status === "Ongoing"
                        ? "bg-blue-100 text-blue-600"
                        : "bg-yellow-100 text-yellow-600"
                    }`}
                  >
                    {exam.status}
                  </span>
                </td>
                <td className="p-4 text-right">
                  <button className="p-2 hover:bg-gray-200 rounded-full">
                    <MoreHorizontal size={20} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MODAL */}
      {showAddModal && <AddExamModal setShowAddModal={setShowAddModal} />}
    </div>
    </SidebarLayout>
  );
}

/* SUMMARY CARD COMPONENT */
function SummaryCard({ label, value, icon, color }) {
  return (
    <div className={`p-5 rounded-xl shadow-sm ${color}`}>
      <div className="text-3xl mb-2">{icon}</div>
      <div className="text-gray-700 font-medium">{label}</div>
      <div className="text-xl font-semibold">{value}</div>
    </div>
  );
}

/* ADD EXAM MODAL */
function AddExamModal({ setShowAddModal }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-end z-50">
      <div className="bg-white w-full md:w-1/3 h-full p-6 shadow-xl overflow-y-auto">
        <h2 className="text-xl font-bold mb-4">Create New Exam</h2>

        <form className="flex flex-col gap-4">

          <input
            type="text"
            placeholder="Exam Title (e.g., First Term Exam)"
            className="border rounded-lg px-3 py-2"
          />

          <select className="border rounded-lg px-3 py-2">
            <option>Select Class</option>
            <option>Primary 1</option>
            <option>Primary 2</option>
            <option>JSS 1</option>
            <option>JSS 2</option>
            <option>SS 1 Science</option>
          </select>

          <select className="border rounded-lg px-3 py-2">
            <option>Select Term</option>
            <option>1st Term</option>
            <option>2nd Term</option>
            <option>3rd Term</option>
          </select>

          <input
            type="date"
            className="border rounded-lg px-3 py-2"
          />

          <button className="bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
            Save Exam
          </button>
        </form>

        <button
          onClick={() => setShowAddModal(false)}
          className="mt-5 text-gray-500 hover:underline"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
