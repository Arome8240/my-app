import SidebarLayout from "../../Component/Sidebar";
import React, { useState } from "react";
import { FiPlus, FiEdit2, FiTrash2 } from "react-icons/fi";

const classes = ["Nursery 1", "Nursery 2", "Primary 1", "Primary 2", "JSS1", "JSS2", "SS1", "SS2"];
const categories = ["Tuition", "Uniform", "Exam", "Library", "PTA", "Transport"];

const FeeStructure = () => {
  const [selectedClass, setSelectedClass] = useState("");
  const [feeItems, setFeeItems] = useState([{ category: "", amount: "" }]);
  const [allFees, setAllFees] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  // Add item row
  const addItem = () => {
    setFeeItems([...feeItems, { category: "", amount: "" }]);
  };

  // Remove item
  const removeItem = (index) => {
    const updated = [...feeItems];
    updated.splice(index, 1);
    setFeeItems(updated);
  };

  // Update item values
  const updateItem = (index, field, value) => {
    const updated = [...feeItems];
    updated[index][field] = value;
    setFeeItems(updated);
  };

  // Save fee structure
  const saveStructure = () => {
    if (!selectedClass) return alert("Please select a class!");

    const newRecord = {
      className: selectedClass,
      items: feeItems,
    };

    if (editIndex !== null) {
      const updated = [...allFees];
      updated[editIndex] = newRecord;
      setAllFees(updated);
      setEditIndex(null);
    } else {
      setAllFees([...allFees, newRecord]);
    }

    // Reset form
    setSelectedClass("");
    setFeeItems([{ category: "", amount: "" }]);
  };

  // Edit fee structure
  const handleEdit = (index) => {
    const fee = allFees[index];
    setSelectedClass(fee.className);
    setFeeItems(fee.items);
    setEditIndex(index);
  };

  // Delete fee structure
  const handleDelete = (index) => {
    if (!window.confirm("Delete this fee structure?")) return;
    setAllFees(allFees.filter((_, i) => i !== index));
  };

  return (
    <SidebarLayout>
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-8xl mx-auto bg-white p-6 rounded-lg shadow-md">
        <h1 className="text-2xl font-bold mb-6">Fee Structure Management</h1>

        {/* Select Class */}
        <div className="mb-6">
          <label className="font-medium block mb-1">Select Class</label>
          <select
            className="w-full p-2 border rounded"
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
          >
            <option value="">-- Select Class --</option>
            {classes.map((cls) => (
              <option key={cls} value={cls}>
                {cls}
              </option>
            ))}
          </select>
        </div>

        {/* Fee Items Table */}
        <h2 className="text-lg font-semibold mb-3">Fee Items</h2>
        <div className="space-y-4">
          {feeItems.map((item, index) => (
            <div
              key={index}
              className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-gray-50 p-4 border rounded"
            >
              <select
                className="p-2 border rounded"
                value={item.category}
                onChange={(e) => updateItem(index, "category", e.target.value)}
              >
                <option value="">Select Category</option>
                {categories.map((cat) => (
                  <option key={cat}>{cat}</option>
                ))}
              </select>

              <input
                type="number"
                placeholder="Amount"
                className="p-2 border rounded"
                value={item.amount}
                onChange={(e) => updateItem(index, "amount", e.target.value)}
              />

              <button
                onClick={() => removeItem(index)}
                className="flex items-center justify-center bg-red-500 text-white rounded hover:bg-red-600"
              >
                <FiTrash2 />
              </button>
            </div>
          ))}
        </div>

        <button
          onClick={addItem}
          className="mt-4 flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          <FiPlus /> Add Item
        </button>

        {/* Save Button */}
        <button
          onClick={saveStructure}
          className="w-full mt-6 bg-green-600 text-white py-3 rounded-lg text-lg hover:bg-green-700"
        >
          {editIndex !== null ? "Update Structure" : "Save Fee Structure"}
        </button>
      </div>

      {/* Stored Fee Structures */}
      <div className="max-w-8xl mx-auto mt-10">
        <h2 className="text-xl font-bold mb-4">Saved Fee Structures</h2>

        {allFees.length === 0 ? (
          <p className="text-gray-500">No fee structures added yet.</p>
        ) : (
          <div className="space-y-4">
            {allFees.map((fee, index) => (
              <div key={index} className="bg-white shadow rounded p-4">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="font-bold text-lg">{fee.className}</h3>

                  <div className="flex gap-3">
                    <button
                      onClick={() => handleEdit(index)}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      <FiEdit2 size={20} />
                    </button>

                    <button
                      onClick={() => handleDelete(index)}
                      className="text-red-600 hover:text-red-800"
                    >
                      <FiTrash2 size={20} />
                    </button>
                  </div>
                </div>

                <table className="w-full border">
                  <thead>
                    <tr className="bg-gray-200">
                      <th className="p-2 border">Category</th>
                      <th className="p-2 border">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {fee.items.map((item, idx) => (
                      <tr key={idx}>
                        <td className="p-2 border">{item.category}</td>
                        <td className="p-2 border">₦{parseFloat(item.amount).toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
    </SidebarLayout>
  );
};

export default FeeStructure;
