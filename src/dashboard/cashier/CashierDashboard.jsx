import React from "react";
import CashierSidebar from "../../Component/CashierSidebar";

const CashierDashboard = () => {
  return (
    <CashierSidebar>
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Cashier Dashboard</h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-5 shadow rounded-xl">
          <h3 className="text-gray-600">Today's Collection</h3>
          <p className="text-3xl font-bold text-emerald-600 mt-2">₦120,000</p>
        </div>

        <div className="bg-white p-5 shadow rounded-xl">
          <h3 className="text-gray-600">Pending Payments</h3>
          <p className="text-3xl font-bold text-red-600 mt-2">₦75,500</p>
        </div>

        <div className="bg-white p-5 shadow rounded-xl">
          <h3 className="text-gray-600">Total Students owing</h3>
          <p className="text-3xl font-bold text-yellow-600 mt-2">42</p>
        </div>

        <div className="bg-white p-5 shadow rounded-xl">
          <h3 className="text-gray-600">Completed Payments</h3>
          <p className="text-3xl font-bold text-blue-600 mt-2">318</p>
        </div>
      </div>

      {/* Section */}
      <div className="mt-8 bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-semibold mb-4">Recent Transactions</h2>

        <table className="w-full">
          <thead>
            <tr className="bg-emerald-50">
              <th className="p-3 text-left">Student</th>
              <th className="p-3 text-left">Class</th>
              <th className="p-3 text-left">Amount</th>
              <th className="p-3 text-left">Date</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b">
              <td className="p-3">John Musa</td>
              <td className="p-3">SS1</td>
              <td className="p-3">₦25,000</td>
              <td className="p-3">Today</td>
            </tr>
            <tr className="border-b">
              <td className="p-3">Mary Sam</td>
              <td className="p-3">JSS2</td>
              <td className="p-3">₦18,000</td>
              <td className="p-3">Today</td>
            </tr>
          </tbody>
        </table>

      </div>
    </div>
    </CashierSidebar>
  );
};

export default CashierDashboard;
