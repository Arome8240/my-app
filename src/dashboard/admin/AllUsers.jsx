import React, { useState, useMemo } from "react";

import SidebarLayout from "../../Component/Sidebar";
import { Line } from "react-chartjs-2";

import {
  Bell,
  Search,
  User,
  ArrowUp,
  ArrowDown,
  PieChart,
} from "lucide-react";

export default function UserTable() {
  // Sample User Data
  const usersData = [
    { id: 1, name: "John Doe", email: "john@example.com", role: "Admin", status: "Active" },
    { id: 2, name: "Mary Stone", email: "mary@example.com", role: "Teacher", status: "Inactive" },
    { id: 3, name: "Samuel Paul", email: "sam@example.com", role: "Student", status: "Active" },
    { id: 4, name: "Aisha Ibrahim", email: "aisha@example.com", role: "Admin", status: "Suspended" },
    { id: 5, name: "Mike Jasper", email: "mike@example.com", role: "Teacher", status: "Active" },
    { id: 6, name: "Fatima Yusuf", email: "fatima@example.com", role: "Student", status: "Inactive" },
    { id: 7, name: "Peter Daniel", email: "peter@example.com", role: "Teacher", status: "Active" },
    { id: 8, name: "Blessing Uche", email: "blessing@example.com", role: "Student", status: "Active" },
  ];

  // Search & Pagination
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const rowsPerPage = 5;

  // Filtered Users
  const filteredUsers = useMemo(() => {
    return usersData.filter((u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  // Pagination logic
  const totalPages = Math.ceil(filteredUsers.length / rowsPerPage);
  const paginatedUsers = filteredUsers.slice(
    (page - 1) * rowsPerPage,
    page * rowsPerPage
  );

  // Badge Colors
  const roleColors = {
    Admin: "bg-purple-100 text-purple-700",
    Teacher: "bg-blue-100 text-blue-700",
    Student: "bg-green-100 text-green-700",
  };

  const statusColors = {
    Active: "bg-green-100 text-green-700",
    Inactive: "bg-gray-200 text-gray-700",
    Suspended: "bg-red-100 text-red-700",
  };

  return (
    <SidebarLayout>
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="bg-white p-6 shadow rounded-lg">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-800">User Management</h2>

          <input
            type="text"
            placeholder="Search users..."
            className="px-4 py-2 border rounded-md focus:ring focus:ring-blue-300"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-100 border-b">
                <th className="p-3 text-left">User</th>
                <th className="p-3 text-left">Email</th>
                <th className="p-3 text-left">Role</th>
                <th className="p-3 text-left">Status</th>
                <th className="p-3 text-left">Actions</th>
              </tr>
            </thead>

            <tbody>
              {paginatedUsers.map((user) => (
                <tr key={user.id} className="border-b hover:bg-gray-50">
                  <td className="p-3 font-medium text-gray-800">{user.name}</td>
                  <td className="p-3 text-gray-600">{user.email}</td>
                  <td className="p-3">
                    <span
                      className={`px-3 py-1 rounded-full text-sm ${roleColors[user.role]}`}
                    >
                      {user.role}
                    </span>
                  </td>
                  <td className="p-3">
                    <span
                      className={`px-3 py-1 rounded-full text-sm ${statusColors[user.status]}`}
                    >
                      {user.status}
                    </span>
                  </td>
                  <td className="p-3">
                    <button className="text-blue-600 hover:underline mr-3">Edit</button>
                    <button className="text-red-600 hover:underline">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Empty State */}
          {paginatedUsers.length === 0 && (
            <p className="text-center py-4 text-gray-500">No users found.</p>
          )}
        </div>

        {/* Pagination */}
        <div className="flex justify-between items-center mt-6">
          <p className="text-sm text-gray-600">
            Page {page} of {totalPages}
          </p>

          <div className="flex space-x-2">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
            >
              Previous
            </button>

            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
     </SidebarLayout>
  );
}
