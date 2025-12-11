// src/pages/InvoiceGeneration.jsx
import SidebarLayout from "../../Component/Sidebar";
import React, { useState } from "react";
import { FiPlus, FiTrash2 } from "react-icons/fi";

const InvoiceGeneration = () => {
  const [student, setStudent] = useState("");
  const [invoiceItems, setInvoiceItems] = useState([
    { description: "", amount: "" },
  ]);

  const [invoiceDetails, setInvoiceDetails] = useState({
    invoiceNumber: "",
    dueDate: "",
    notes: "",
  });

  // Add new invoice item row
  const addItem = () => {
    setInvoiceItems([...invoiceItems, { description: "", amount: "" }]);
  };

  // Remove item
  const removeItem = (index) => {
    const updated = [...invoiceItems];
    updated.splice(index, 1);
    setInvoiceItems(updated);
  };

  // Update item value
  const handleItemChange = (index, field, value) => {
    const updated = [...invoiceItems];
    updated[index][field] = value;
    setInvoiceItems(updated);
  };

  // Calculate total amount
  const totalAmount = invoiceItems.reduce((sum, item) => {
    return sum + (parseFloat(item.amount) || 0);
  }, 0);

  const handleSubmit = () => {
    alert("Invoice Generated Successfully!");
  };

  return (
    <SidebarLayout>
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-8xl mx-auto bg-white p-6 rounded-lg shadow">
        <h1 className="text-2xl font-bold mb-6">Invoice Generation</h1>

        {/* Student Selector */}
        <div className="mb-6">
          <label className="block font-medium mb-1">Select Student</label>
          <select
            className="w-full border rounded p-2"
            value={student}
            onChange={(e) => setStudent(e.target.value)}
          >
            <option value="">-- Select Student --</option>
            <option value="John Doe">John Doe</option>
            <option value="Mary Adams">Mary Adams</option>
            <option value="Samuel Collins">Samuel Collins</option>
          </select>
        </div>

        {/* Invoice Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block mb-1 font-medium">Invoice Number</label>
            <input
              type="text"
              className="w-full border rounded p-2"
              placeholder="INV-2025-001"
              value={invoiceDetails.invoiceNumber}
              onChange={(e) =>
                setInvoiceDetails({
                  ...invoiceDetails,
                  invoiceNumber: e.target.value,
                })
              }
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Due Date</label>
            <input
              type="date"
              className="w-full border rounded p-2"
              value={invoiceDetails.dueDate}
              onChange={(e) =>
                setInvoiceDetails({
                  ...invoiceDetails,
                  dueDate: e.target.value,
                })
              }
            />
          </div>
        </div>

        {/* Invoice Items */}
        <h2 className="text-lg font-semibold mb-3">Invoice Items</h2>

        <div className="space-y-3 mb-6">
          {invoiceItems.map((item, index) => (
            <div
              key={index}
              className="grid grid-cols-1 md:grid-cols-3 gap-3 bg-gray-50 p-4 rounded border"
            >
              <input
                type="text"
                placeholder="Description"
                className="border rounded p-2"
                value={item.description}
                onChange={(e) =>
                  handleItemChange(index, "description", e.target.value)
                }
              />

              <input
                type="number"
                placeholder="Amount"
                className="border rounded p-2"
                value={item.amount}
                onChange={(e) =>
                  handleItemChange(index, "amount", e.target.value)
                }
              />

              <button
                onClick={() => removeItem(index)}
                className="bg-red-500 text-white rounded px-4 py-2 flex items-center justify-center hover:bg-red-600"
              >
                <FiTrash2 />
              </button>
            </div>
          ))}

          <button
            onClick={addItem}
            className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            <FiPlus /> Add Item
          </button>
        </div>

        {/* Notes */}
        <div className="mb-6">
          <label className="block mb-1 font-medium">Notes</label>
          <textarea
            className="w-full border rounded p-2 h-24"
            placeholder="Optional notes..."
            value={invoiceDetails.notes}
            onChange={(e) =>
              setInvoiceDetails({ ...invoiceDetails, notes: e.target.value })
            }
          ></textarea>
        </div>

        {/* Total */}
        <div className="text-right text-xl font-bold mb-6">
          Total: ₦{totalAmount.toLocaleString()}
        </div>

        {/* Generate Button */}
        <button
          onClick={handleSubmit}
          className="w-50 bg-green-600 text-white py-3 rounded text-lg hover:bg-green-700"
        >
          Generate Invoice
        </button>
      </div>
    </div>
    </SidebarLayout>
  );
};

export default InvoiceGeneration;
