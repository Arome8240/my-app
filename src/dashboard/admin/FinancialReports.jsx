import SidebarLayout from "../../Component/Sidebar";
import React, { useState } from "react";
import { FiDownload } from "react-icons/fi";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";
import jsPDF from "jspdf";

const incomeData = [
  { month: "Jan", Paid: 4000, Pending: 1200 },
  { month: "Feb", Paid: 3800, Pending: 1000 },
  { month: "Mar", Paid: 4500, Pending: 1600 },
  { month: "Apr", Paid: 4200, Pending: 1500 },
  { month: "May", Paid: 4800, Pending: 1700 },
];

const expenseData = [
  { name: "Salaries", value: 5000 },
  { name: "Maintenance", value: 1200 },
  { name: "Utilities", value: 800 },
  { name: "Others", value: 500 },
];

const COLORS = ["#2563EB", "#16A34A", "#F43F5E", "#F59E0B"];

const FinancialReports = () => {
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const totalIncome = incomeData.reduce((sum, d) => sum + d.Paid, 0);
  const totalPending = incomeData.reduce((sum, d) => sum + d.Pending, 0);
  const totalExpenses = expenseData.reduce((sum, d) => sum + d.value, 0);

  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("Financial Report", 20, 20);
    doc.setFontSize(12);
    doc.text(`Date Range: ${fromDate || "N/A"} - ${toDate || "N/A"}`, 20, 35);

    doc.text("Summary:", 20, 50);
    doc.text(`Total Income: $${totalIncome}`, 20, 60);
    doc.text(`Total Pending: $${totalPending}`, 20, 70);
    doc.text(`Total Expenses: $${totalExpenses}`, 20, 80);

    doc.save("financial-report.pdf");
  };

  return (
    <SidebarLayout>
    <div className="max-w-8xl mx-auto p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-6">Financial Reports</h1>

      {/* Filters */}
      <div className="bg-white p-6 rounded-md shadow-md mb-6">
        <h2 className="text-lg font-semibold mb-4">Filter by Date</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="text-sm font-medium">From</label>
            <input
              type="date"
              className="w-full p-3 border rounded-md"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
            />
          </div>
          <div>
            <label className="text-sm font-medium">To</label>
            <input
              type="date"
              className="w-full p-3 border rounded-md"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
            />
          </div>
          <div className="flex items-end">
            <button
              onClick={downloadPDF}
              className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center gap-2 w-full"
            >
              <FiDownload /> Download Report
            </button>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-6">
        <div className="bg-green-100 p-6 rounded-md shadow-md">
          <h2 className="text-lg font-semibold">Total Income</h2>
          <p className="text-3xl font-bold text-green-500">${totalIncome}</p>
        </div>
        <div className="bg-red-100 p-6 rounded-md shadow-md">
          <h2 className="text-lg font-semibold">Pending Fees</h2>
          <p className="text-3xl font-bold text-red-500">${totalPending}</p>
        </div>
        <div className="bg-yellow-100 p-6 rounded-md shadow-md">
          <h2 className="text-lg font-semibold">Total Expenses</h2>
          <p className="text-3xl font-bold text-yellow-600">${totalExpenses}</p>
        </div>
      </div>

      {/* Income Overview Chart */}
      <div className="bg-white p-6 rounded-md shadow-md mb-6">
        <h2 className="text-lg font-semibold mb-4">Income Overview (Paid vs Pending)</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={incomeData}>
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="Paid" fill="#16A34A" />
            <Bar dataKey="Pending" fill="#EF4444" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Expenses Pie Chart */}
      <div className="bg-white p-6 rounded-md shadow-md mb-6">
        <h2 className="text-lg font-semibold mb-4">Expenses Breakdown</h2>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={expenseData}
              cx="50%"
              cy="50%"
              outerRadius={100}
              dataKey="value"
              label
            >
              {expenseData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Detailed Table */}
      <div className="bg-white p-6 rounded-md shadow-md mb-10">
        <h2 className="text-lg font-semibold mb-4">Detailed Income Report</h2>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-200 text-gray-700">
              <th className="p-3 border">Month</th>
              <th className="p-3 border">Paid</th>
              <th className="p-3 border">Pending</th>
              <th className="p-3 border">Total</th>
            </tr>
          </thead>
          <tbody>
            {incomeData.map((row, i) => (
              <tr key={i} className="hover:bg-gray-50">
                <td className="p-3 border">{row.month}</td>
                <td className="p-3 border text-green-600">${row.Paid}</td>
                <td className="p-3 border text-red-600">${row.Pending}</td>
                <td className="p-3 border font-semibold">
                  ${row.Paid + row.Pending}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
    </SidebarLayout>
  );
};

export default FinancialReports;
