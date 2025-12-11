import React from "react";
import ParentSidebar from "../../Component/ParentSidebar";

const ParentDashboard = () => {
  return (
    <ParentSidebar>
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Parent Dashboard</h1>

      {/* Top Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-5 shadow rounded-xl">
          <h3 className="text-gray-600">Ward Average Score</h3>
          <p className="text-3xl font-bold text-blue-600 mt-2">82%</p>
        </div>

        <div className="bg-white p-5 shadow rounded-xl">
          <h3 className="text-gray-600">Attendance Rate</h3>
          <p className="text-3xl font-bold text-green-600 mt-2">94%</p>
        </div>

        <div className="bg-white p-5 shadow rounded-xl">
          <h3 className="text-gray-600">Outstanding Fees</h3>
          <p className="text-3xl font-bold text-red-600 mt-2">₦45,000</p>
        </div>

        <div className="bg-white p-5 shadow rounded-xl">
          <h3 className="text-gray-600">Unread Messages</h3>
          <p className="text-3xl font-bold text-yellow-600 mt-2">7</p>
        </div>
      </div>
    </div>
    </ParentSidebar>
  );
};

export default ParentDashboard;
