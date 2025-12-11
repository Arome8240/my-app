import SidebarLayout from "../../Component/Sidebar";
import React, { useState } from "react";
import { Plus, MoreHorizontal, Filter, Search } from "lucide-react";

export default function ClassManagement() {
  const [showAddModal, setShowAddModal] = useState(false);

  const classes = [
    {
      name: "JSS 1A",
      level: "Junior Secondary",
      teacher: "Mrs. Okafor",
      students: 32,
      status: "Active",
    },
    {
      name: "SS 2 Science",
      level: "Senior Secondary",
      teacher: "Mr. John",
      students: 27,
      status: "Active",
    },
    {
      name: "Primary 4B",
      level: "Primary",
      teacher: "Miss Sarah",
      students: 41,
      status: "Inactive",
    },
  ];

  return (
    <SidebarLayout>
    <div className="p-6">

      {/* HEADER */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Class Management</h1>
          <p className="text-gray-500 text-sm">Manage classes & teacher assignments</p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700"
        >
          <Plus size={18} />
          Add Class
        </button>
      </div>

      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <SummaryCard label="Total Classes" value="38"  color="bg-green-100 text-green-700" />
        <SummaryCard label="Active Classes" value="35"  color="bg-yellow-100 text-green-700" />
        <SummaryCard label="Assigned Teachers" value="29"  color="bg-blue-100 text-green-700"/>
      </div>

      {/* SEARCH & FILTER */}
      <div className="flex flex-col md:flex-row items-center gap-3 mb-6">
        <div className="flex items-center bg-white rounded-lg shadow-sm border px-3 py-2 w-full md:w-1/2">
          <Search size={18} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search class by name..."
            className="ml-2 w-full focus:outline-none"
          />
        </div>

        <button className="flex items-center gap-2 px-4 py-2 border rounded-lg bg-white shadow-sm hover:bg-gray-50">
          <Filter size={18} />
          Filter
        </button>
      </div>

      {/* CLASSES TABLE */}
      <div className="bg-white rounded-xl shadow-sm border">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-50 text-left">
              <th className="p-4 text-gray-600 text-sm font-medium">Class Name</th>
              <th className="p-4 text-gray-600 text-sm font-medium">Level</th>
              <th className="p-4 text-gray-600 text-sm font-medium">Teacher</th>
              <th className="p-4 text-gray-600 text-sm font-medium">Students</th>
              <th className="p-4 text-gray-600 text-sm font-medium">Status</th>
              <th className="p-4 text-gray-600 text-sm font-medium text-right">Action</th>
            </tr>
          </thead>

          <tbody>
            {classes.map((c, index) => (
              <tr key={index} className="border-t hover:bg-gray-50">
                <td className="p-4 font-medium text-gray-800">{c.name}</td>
                <td className="p-4 text-gray-600">{c.level}</td>
                <td className="p-4 text-gray-700">{c.teacher}</td>
                <td className="p-4 text-gray-700">{c.students} students</td>
                <td className="p-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${
                      c.status === "Active"
                        ? "bg-green-100 text-green-600"
                        : "bg-red-100 text-red-600"
                    }`}
                  >
                    {c.status}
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

      {/* ADD CLASS MODAL */}
      {showAddModal && <AddClassModal setShowAddModal={setShowAddModal} />}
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


/* ADD CLASS MODAL COMPONENT */
function AddClassModal({ setShowAddModal }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-end">
      <div className="bg-white w-full md:w-1/3 h-full p-6 shadow-xl">
        <h2 className="text-xl font-bold mb-4">Add New Class</h2>

        <form className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Class Name (e.g., JSS 2A)"
            className="border rounded-lg px-3 py-2"
          />

          <select className="border rounded-lg px-3 py-2">
            <option>Select Level</option>
            <option>Primary</option>
            <option>Junior Secondary</option>
            <option>Senior Secondary</option>
          </select>

          <select className="border rounded-lg px-3 py-2">
            <option>Select Teaher</option>
            <option>Jhon</option>
            <option>Junior dev</option>
            <option>Senior dev</option>
          </select>

          <button className="bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
            Save Class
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
