import SidebarLayout from "../../Component/Sidebar";

import React, { useState } from "react";
import { FiRotateCw } from "react-icons/fi";

const rollbackData = [
  {
    id: 1,
    type: "Promotion",
    date: "2025-11-19 08:30",
    students: [
      { name: "John Doe", fromClass: "Class 1", toClass: "Class 2" },
      { name: "Jane Smith", fromClass: "Class 2", toClass: "Class 3" },
    ],
  },
  {
    id: 2,
    type: "Bulk Enrollment",
    date: "2025-11-18 14:20",
    students: [
      { name: "Michael Johnson", enrolledClass: "Class 1" },
      { name: "Emily Davis", enrolledClass: "Class 2" },
    ],
  },
  {
    id: 3,
    type: "Update",
    date: "2025-11-17 10:15",
    students: [
      { name: "William Brown", oldClass: "Class 2", newClass: "Class 3" },
    ],
  },
];

const Rollback = () => {
  const [actions, setActions] = useState(rollbackData);
  const [filterType, setFilterType] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const handleRollback = (actionId) => {
    const confirmed = window.confirm("Are you sure you want to rollback this action?");
    if (!confirmed) return;

    setActions(actions.filter((action) => action.id !== actionId));
    alert("Rollback successful!");
  };

  // Filter and search actions
  const filteredActions = actions.filter((action) => {
    const matchesType = filterType ? action.type === filterType : true;
    const matchesSearch =
      searchQuery === "" ||
      action.students.some((s) => s.name.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesType && matchesSearch;
  });

  return (
    <SidebarLayout>
    <div className="max-w-8xl mx-auto p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-6">Rollback Actions</h1>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <select
          className="p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
        >
          <option value="">All Types</option>
          <option value="Promotion">Promotion</option>
          <option value="Bulk Enrollment">Bulk Enrollment</option>
          <option value="Update">Update</option>
        </select>
        <input
          type="text"
          placeholder="Search by student name..."
          className="p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 flex-1"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {filteredActions.length === 0 ? (
        <p className="text-gray-500">No actions match your filter/search.</p>
      ) : (
        <div className="space-y-4">
          {filteredActions.map((action) => (
            <div
              key={action.id}
              className="bg-white p-4 rounded-md shadow-sm flex flex-col md:flex-row md:justify-between items-start md:items-center"
            >
              <div>
                <h2 className="font-semibold">{action.type}</h2>
                <p className="text-gray-500 text-sm mb-2">Date: {action.date}</p>
                <div>
                  <span className="font-medium">Affected Students:</span>
                  <ul className="list-disc pl-5 text-gray-600">
                    {action.students.map((student, idx) => (
                      <li key={idx}>
                        {student.name}{" "}
                        {student.fromClass && student.toClass
                          ? `(${student.fromClass} → ${student.toClass})`
                          : student.enrolledClass
                          ? `(Enrolled: ${student.enrolledClass})`
                          : student.oldClass && student.newClass
                          ? `(Updated: ${student.oldClass} → ${student.newClass})`
                          : ""}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <button
                onClick={() => handleRollback(action.id)}
                className="mt-4 md:mt-0 px-6 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 flex items-center gap-2"
              >
                <FiRotateCw /> Rollback
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
    </SidebarLayout>
  );
};

export default Rollback;
