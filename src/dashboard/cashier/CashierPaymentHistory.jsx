import React from "react";
import CashierSidebar from "../../Component/CashierSidebar";

const PaymentHistory = () => {
  const payments = [
    { id: 1, student: "John Doe", amount: "₦50,000", date: "2025-11-25" },
    { id: 2, student: "Mary Joseph", amount: "₦30,000", date: "2025-11-24" },
  ];

  return (
    <CashierSidebar>
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Payment History</h2>

      <div className="bg-white shadow rounded-xl p-6">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="p-3">Student</th>
              <th className="p-3">Amount</th>
              <th className="p-3">Date</th>
            </tr>
          </thead>

          <tbody>
            {payments.map((pay) => (
              <tr key={pay.id} className="border-t">
                <td className="p-3">{pay.student}</td>
                <td className="p-3">{pay.amount}</td>
                <td className="p-3">{pay.date}</td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
    </CashierSidebar>
  );
};

export default PaymentHistory;
