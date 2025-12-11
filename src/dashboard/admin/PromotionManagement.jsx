import SidebarLayout from "../../Component/Sidebar";

import React, { useState } from "react";

const studentsData = [
  { id: 1, name: "John Doe", currentClass: "Class 1" },
  { id: 2, name: "Jane Smith", currentClass: "Class 2" },
  { id: 3, name: "Michael Johnson", currentClass: "Class 1" },
  { id: 4, name: "Emily Davis", currentClass: "Class 3" },
  { id: 5, name: "William Brown", currentClass: "Class 2" },
];

const classes = ["Class 1", "Class 2", "Class 3", "Class 4", "Class 5"];

const PromotionManagement = () => {
  const [students, setStudents] = useState(studentsData);
  const [selectedStudents, setSelectedStudents] = useState([]);
  const [promotionClass, setPromotionClass] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [promotionHistory, setPromotionHistory] = useState([]);

  // Toggle student selection
  const toggleSelectStudent = (id) => {
    if (selectedStudents.includes(id)) {
      setSelectedStudents(selectedStudents.filter((s) => s !== id));
    } else {
      setSelectedStudents([...selectedStudents, id]);
    }
  };

  // Handle promotion
  const handlePromote = () => {
    if (!promotionClass || selectedStudents.length === 0) {
      alert("Please select students and choose the class to promote to.");
      return;
    }

    const now = new Date();
    const updatedStudents = students.map((student) => {
      if (selectedStudents.includes(student.id)) {
        // Add promotion to history
        setPromotionHistory((prev) => [
          ...prev,
          {
            studentName: student.name,
            fromClass: student.currentClass,
            toClass: promotionClass,
            date: now.toLocaleString(),
          },
        ]);
        return { ...student, currentClass: promotionClass };
      }
      return student;
    });

    setStudents(updatedStudents);
    setSelectedStudents([]);
    setPromotionClass("");
  };

  // Undo last promotion
  const handleUndo = () => {
    if (promotionHistory.length === 0) return;

    const lastPromotion = promotionHistory[promotionHistory.length - 1];

    setStudents((prev) =>
      prev.map((student) =>
        student.name === lastPromotion.studentName
          ? { ...student, currentClass: lastPromotion.fromClass }
          : student
      )
    );

    setPromotionHistory(promotionHistory.slice(0, -1));
  };

  // Filter students by search
  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.currentClass.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
      <SidebarLayout>
    <div className="max-w-8xl mx-auto p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-6">Promotion Management</h1>

      {/* Promotion Form */}
      <div className="bg-white p-6 rounded-md shadow-md mb-6">
        <h2 className="text-lg font-semibold mb-4">Promote Selected Students</h2>

        <div className="mb-4">
          <label className="block font-medium mb-2">Select New Class</label>
          <select
            className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={promotionClass}
            onChange={(e) => setPromotionClass(e.target.value)}
          >
            <option value="">-- Select Class --</option>
            {classes.map((cls) => (
              <option key={cls} value={cls}>
                {cls}
              </option>
            ))}
          </select>
        </div>

        <div className="flex gap-4">
          <button
            onClick={handlePromote}
            className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition"
          >
            Promote
          </button>
          <button
            onClick={handleUndo}
            disabled={promotionHistory.length === 0}
            className="px-6 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition disabled:opacity-50"
          >
            Undo Last Promotion
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="mb-4">
        <input
          type="text"
          placeholder="Search by name or class..."
          className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Student List */}
      <div className="bg-white p-6 rounded-md shadow-md mb-6">
        <h2 className="text-lg font-semibold mb-4">Student List</h2>
        <table className="w-full table-auto border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-3 border text-left">Select</th>
              <th className="p-3 border text-left">Student Name</th>
              <th className="p-3 border text-left">Current Class</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.map((student) => (
              <tr key={student.id} className="hover:bg-gray-50">
                <td className="p-3 border">
                  <input
                    type="checkbox"
                    checked={selectedStudents.includes(student.id)}
                    onChange={() => toggleSelectStudent(student.id)}
                  />
                </td>
                <td className="p-3 border">{student.name}</td>
                <td className="p-3 border">{student.currentClass}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Promotion History */}
      <div className="bg-white p-6 rounded-md shadow-md">
        <h2 className="text-lg font-semibold mb-4">Promotion History</h2>
        {promotionHistory.length === 0 ? (
          <p className="text-gray-500">No promotions yet.</p>
        ) : (
          <ul className="space-y-2">
            {promotionHistory
              .slice()
              .reverse()
              .map((history, index) => (
                <li
                  key={index}
                  className="p-3 border rounded-md bg-gray-50 flex justify-between items-center"
                >
                  <div>
                    <p>
                      <span className="font-semibold">{history.studentName}</span> promoted from{" "}
                      <span className="font-medium">{history.fromClass}</span> to{" "}
                      <span className="font-medium">{history.toClass}</span>
                    </p>
                    <p className="text-gray-500 text-sm">{history.date}</p>
                  </div>
                </li>
              ))}
          </ul>
        )}
      </div>
    </div>
    </SidebarLayout>
  );
};

export default PromotionManagement;
