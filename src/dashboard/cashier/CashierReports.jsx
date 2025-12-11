import React from "react";
import CashierSidebar from "../../Component/CashierSidebar";

const CashierReports = () => {
  return (
    <CashierSidebar>
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Finance Reports</h2>

      <div className="bg-white p-6 rounded-xl shadow w-full md:w-2/3">

        <label className="block mb-2 font-semibold">Select Date Range</label>
        <div className="flex gap-4 mb-4">
          <input type="date" className="border p-3 rounded w-full" />
          <input type="date" className="border p-3 rounded w-full" />
        </div>

        <button className="bg-purple-700 text-white p-3 rounded w-full">
          Generate Report
        </button>

      </div>
    </div>
    </CashierSidebar>
  );
};

export default CashierReports;
