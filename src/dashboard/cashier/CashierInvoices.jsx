import React from "react";
import CashierSidebar from "../../Component/CashierSidebar";

const Invoices = () => {
  return (
    <CashierSidebar>
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Invoices & Billing</h2>

      <div className="bg-white p-6 rounded-xl shadow w-full md:w-2/3">

        <label className="block mb-2 font-semibold">Student Name</label>
        <input className="border p-3 rounded w-full mb-4" placeholder="Enter name" />

        <label className="block mb-2 font-semibold">Invoice Type</label>
        <select className="border p-3 rounded w-full mb-4">
          <option>Tuition Fee</option>
          <option>Exam Fee</option>
          <option>Library Fine</option>
        </select>

        <label className="block mb-2 font-semibold">Amount</label>
        <input type="number" className="border p-3 rounded w-full mb-4" />

        <button className="bg-green-700 text-white p-3 rounded w-full">
          Create Invoice
        </button>
      </div>
    </div>
    </CashierSidebar>
  );
};

export default Invoices;
