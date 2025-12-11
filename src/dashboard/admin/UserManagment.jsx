import React, { useState } from "react";
import { UserPlus, Search, Filter, Loader2 } from "lucide-react";
import SidebarLayout from "../../Component/Sidebar";
import AddUserModal from "./AddUserModal";

export default function UserManagement() {
  const [showModal, setShowModal] = useState(false);

  return (
     <SidebarLayout>
    <div className="p-6 space-y-6">

      {/* Page Title */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold text-gray-800">Users</h1>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-[#2563EB] hover:bg-[#1E4FCC] text-white px-4 py-2 rounded-lg shadow-sm transition"
        >
          <UserPlus size={18} />
          Add User
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
  <SummaryCard 
    label="Total Student" 
    value="62" 
    icon="🧑‍🤝‍🧑"
    color="bg-yellow-100 text-yellow-700"
  />

  <SummaryCard 
    label="Total Teachers" 
    value="10" 
    icon="🛡️"
    color="bg-green-100 text-green-700"
  />

  <SummaryCard 
    label="Total Parent" 
    value="0" 
    icon="⏳"
    color="bg-red-100 text-red-700"
  />

  <SummaryCard 
    label="Admins" 
    value="5" 
    icon="⭐"
    color="bg-blue-100 text-blue-700"
  />
</div>


      {/* Search & Filters */}
      <div className="flex flex-col gap-3 md:flex-row justify-between items-center bg-white p-4 rounded-xl shadow-sm">
        <div className="relative w-full md:w-1/3">
          <Search className="absolute top-2.5 left-2.5 text-gray-400" size={18} />
          <input
            placeholder="Search user by email..."
            className="w-full border rounded-lg py-2 pl-9 pr-3 focus:ring-2 focus:ring-blue-200"
          />
        </div>

        <div className="flex gap-3">
          <button className="border px-4 py-2 rounded-lg flex items-center gap-2">
            <Filter size={18} />
            Filter by Role
          </button>

          <button className="border px-4 py-2 rounded-lg">Filter by Status</button>

          <button className="px-4 py-2 rounded-lg border text-gray-600 hover:bg-gray-100">
            Clear Filters
          </button>
        </div>
      </div>

      {/* User List */}
      <div className="bg-white rounded-xl shadow-sm">
        <h2 className="p-4 text-lg font-medium border-b">Users (62)</h2>

        <div className="divide-y">
          {[1, 2, 3, 4].map((u) => (
            <UserRow key={u} />
          ))}
        </div>
      </div>

      {/* Modal */}
      {showModal && <AddUserModal onClose={() => setShowModal(false)} />}
    </div>
    </SidebarLayout>
  );
}

function SummaryCard({ label, value, icon, color }) {
  return (
    <div className={`p-5 rounded-xl shadow-sm ${color}`}>
      <div className="text-3xl mb-2">{icon}</div>
      <div className="text-gray-700 font-medium">{label}</div>
      <div className="text-xl font-semibold">{value}</div>
    </div>
  );
}


function UserRow() {
  return (
    <div className="flex justify-between items-center p-4 hover:bg-gray-50">
      <div>
        <h3 className="font-semibold text-gray-800">John Doe</h3>
        <p className="text-sm text-gray-500">johndoe@gmail.com</p>
        <p className="text-sm text-gray-400">Science Teacher</p>
      </div>

      <div className="flex items-center gap-3">
        <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
          Teacher
        </span>

        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
          Active
        </span>

        <button className="p-2 hover:bg-gray-100 rounded-lg">⋮</button>
      </div>
    </div>
  );
}
