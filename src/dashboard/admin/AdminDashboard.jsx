import React from "react";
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

export default function AdminDashboard() {
  return (
    <SidebarLayout>
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      {/* HEADER */}
      <div className="flex items-center justify-between bg-white p-4 rounded-xl shadow-sm">
        <h1 className="text-2xl font-bold text-indigo-900">Admin Dashboard</h1>

        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute top-2 left-2 h-4 w-4 text-gray-400" />
            <input
              className="bg-gray-100 pl-8 pr-4 py-2 rounded-lg text-sm outline-none"
              placeholder="Search..."
            />
          </div>

          <Bell className="text-gray-700" />
          <div className="h-9 w-9 rounded-full overflow-hidden border">
            <img
              src="https://i.pravatar.cc/100"
              alt="profile"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* NOTIFICATIONS */}
      <div className="mt-4 p-4 bg-gray-100 text-yellow-700 rounded-lg text-sm">
        New User has been registerted.
      </div>

      {/* KPI CARDS */}
      <div className="grid md:grid-cols-4 gap-4 mt-6 ">
        <KpiCard title="Total Users" className="bg-blue-200" value="42,997" percent="+12.5%" positive  />
        <KpiCard title="Total Teachers" className="bg-green-200" value="74,000" percent="+12.5%" positive />
        <KpiCard title="Total Subjects" className="bg-red-200" value="$574.34M" percent="-12.5%" />
        <KpiCard title="Total Classes" className="bg-yellow-100" value="750,000" percent="-12.5%" />
      </div>

      {/* CHART SECTION */}
      <div className="mt-6 bg-white p-6 rounded-xl shadow-sm">
        <div className="flex justify-between items-center">
          <h2 className="font-semibold text-gray-800">Platform Revenue</h2>
          <select className="border px-3 py-1 rounded-lg">
            <option>Monthly</option>
            <option>Yearly</option>
          </select>
        </div>

        {/* Placeholder Chart Box */}
        <div className="mt-4 h-60 bg-gradient-to-b from-indigo-50 to-transparent rounded-lg flex items-center justify-center text-gray-400">
          Revenue Chart (Replace with Recharts or Chart.js)
        </div>
      </div>

      {/* DISTRIBUTIONS */}
      <div className="grid md:grid-cols-2 gap-6 mt-6">
        {/* Property Distribution */}
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h2 className="font-semibold text-gray-800 mb-4">Property Distribution</h2>

          <div className="flex items-center gap-4">
            <PieChart className="h-28 w-28 text-indigo-600" />
            <div className="text-sm text-gray-700 space-y-1">
              <p>Residential — 52.2%</p>
              <p>Commercial — 29.8%</p>
              <p>Mixed Use — 17.2%</p>
            </div>
          </div>
        </div>

        {/* User Distribution */}
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h2 className="font-semibold text-gray-800 mb-4">User Distribution</h2>

          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-600">Investors</p>
              <div className="h-3 bg-gray-200 rounded-full mt-1">
                <div className="h-3 bg-orange-500 w-1/4 rounded-full"></div>
              </div>
            </div>

            <div>
              <p className="text-sm text-gray-600">Developers</p>
              <div className="h-3 bg-gray-200 rounded-full mt-1">
                <div className="h-3 bg-black w-3/4 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* RECENT TRANSACTIONS */}
      <div className="mt-8 bg-white p-6 rounded-xl shadow-sm">
        <h2 className="font-semibold text-gray-800 mb-4">Recent Transactions</h2>

        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-gray-600 border-b">
              <th className="py-2">User</th>
              <th>Property</th>
              <th>Type</th>
              <th>Date</th>
              <th>Status</th>
              <th>Amount</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            <TransactionRow
              user="John Doe"
              property="Beach High Estate"
              type="Investment"
              date="27 June 2025"
              status="Verified"
              amount="$50,000"
            />
            <TransactionRow
              user="John Doe"
              property="TechHub Office Plaza"
              type="Investment"
              date="22 June 2025"
              status="Pending"
              amount="$50,000"
            />
            <TransactionRow
              user="John Doe"
              property="TechHub Office Plaza"
              type="Investment"
              date="18 Apr 2025"
              status="Verified"
              amount="$50,000"
            />
          </tbody>
        </table>
      </div>
    </div>
    </SidebarLayout>
  );
}

/* --- KPI CARD COMPONENT --- */
function KpiCard({ title, value, percent, positive, className }) {
  const base = "p-5 rounded-xl shadow-sm";
  const bgClass = className ? className : "bg-white";
  return (
    <div className={`${base} ${bgClass}`}>
      <p className="text-sm text-gray-500">{title}</p>
      <h3 className="text-2xl font-bold mt-1">{value}</h3>

      <div
        className={`flex items-center gap-1 text-sm mt-1 ${
          positive ? "text-green-600" : "text-red-500"
        }`}
      >
        {positive ? <ArrowUp size={16} /> : <ArrowDown size={16} />}
        {percent}
      </div>
    </div>
  );
}

/* --- TRANSACTION ROW --- */
function TransactionRow({ user, property, type, date, status, amount }) {
  return (
    <tr className="border-b">
      <td className="py-3">{user}</td>
      <td>{property}</td>
      <td>{type}</td>
      <td>{date}</td>
      <td>
        <span
          className={`px-3 py-1 rounded-full text-xs ${
            status === "Verified"
              ? "bg-green-100 text-green-600"
              : "bg-yellow-100 text-yellow-600"
          }`}
        >
          {status}
        </span>
      </td>
      <td>{amount}</td>
      <td className="text-indigo-600 cursor-pointer">View Details</td>
    </tr>
  );
}