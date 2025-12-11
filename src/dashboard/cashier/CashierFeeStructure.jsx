import React from "react";
import CashierSidebar from "../../Component/CashierSidebar";

const CashierFeeStructure = () => {
  const structure = [
    { class: "JSS1", tuition: "₦45,000", transport: "₦10,000" },
    { class: "SS2", tuition: "₦60,000", transport: "₦12,000" },
  ];

  return (
    <CashierSidebar>
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Fee Structure</h2>

      <div className="bg-white p-6 rounded-xl shadow">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-3">Class</th>
              <th className="p-3">Tuition</th>
              <th className="p-3">Transport</th>
            </tr>
          </thead>

          <tbody>
            {structure.map((row, i) => (
              <tr key={i} className="border-t">
                <td className="p-3">{row.class}</td>
                <td className="p-3">{row.tuition}</td>
                <td className="p-3">{row.transport}</td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
    </CashierSidebar>
  );
};

export default CashierFeeStructure;
