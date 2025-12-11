import React from "react";
import ParentSidebar from "../../Component/ParentSidebar";

const ParentFees = () => {
  const fees = [
    { title: "School Fees", amount: 45000, status: "Pending" },
    { title: "Uniform Fee", amount: 15000, status: "Paid" },
    { title: "PTA Levy", amount: 5000, status: "Pending" },
  ];

  return (
    <ParentSidebar>
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Fee Payment</h1>

      <div className="bg-white p-5 shadow rounded-xl">
        <h3 className="text-lg font-semibold mb-4">Your Fees</h3>

        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-blue-50">
              <th className="p-3 text-left">Fee Type</th>
              <th className="p-3 text-left">Amount (₦)</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3"></th>
            </tr>
          </thead>

          <tbody>
            {fees.map((item, i) => (
              <tr key={i} className="border-b hover:bg-gray-50">
                <td className="p-3">{item.title}</td>
                <td className="p-3 font-semibold">{item.amount}</td>
                <td
                  className={`p-3 font-semibold ${
                    item.status === "Paid" ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {item.status}
                </td>

                <td className="p-3">
                  {item.status === "Pending" && (
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                      Pay Now
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
    </ParentSidebar>
  );
};

export default ParentFees;
