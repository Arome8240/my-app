import React, { useState } from "react";
import CashierSidebar from "../../Component/CashierSidebar";

const FeeCollection = () => {
  const [student, setStudent] = useState("");
  const [amount, setAmount] = useState("");

  return (
    <CashierSidebar>
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Fee Collection</h2>

      <div className="bg-white p-6 rounded-xl shadow w-full md:w-2/3">
        <label className="block mb-2 font-semibold">Search Student</label>
        <input
          type="text"
          className="w-full border p-3 rounded mb-4"
          placeholder="Enter name or student ID"
          value={student}
          onChange={(e) => setStudent(e.target.value)}
        />

        <label className="block mb-2 font-semibold">Select Fee Type</label>
        <select className="w-full border p-3 rounded mb-4">
          <option>Tuition Fee</option>
          <option>Exam Fee</option>
          <option>Transport Fee</option>
          <option>Hostel Fee</option>
        </select>

        <label className="block mb-2 font-semibold">Amount</label>
        <input
          type="number"
          className="w-full border p-3 rounded mb-4"
          placeholder="Enter amount"
        />

        <button className="bg-blue-700 text-white p-3 rounded w-full">
          Collect Payment
        </button>
      </div>
    </div>
    </CashierSidebar>
  );
};

export default FeeCollection;
