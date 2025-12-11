import React, { useState } from "react";
import SidebarLayout from "../../Component/Sidebar";
import { Plus, Search, Pencil, Trash2, X } from "lucide-react";

export default function SubjectManagement() {
  const [search, setSearch] = useState("");
  const [subjects, setSubjects] = useState([
    { id: 1, name: "Mathematics", code: "MTH101", classLevel: "SS1", formMaster: "Mr. John Doe" },
    { id: 2, name: "English Language", code: "ENG102", classLevel: "SS2", formMaster: "Ms. Jane Smith" },
    { id: 3, name: "Physics", code: "PHY103", classLevel: "SS3", formMaster: "Dr. Albert Newton" },
    { id: 3, name: "Hausa", code: "HAU103", classLevel: "SS3", formMaster: "Dr. Aisha Bello" },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);

  const [form, setForm] = useState({
    name: "",
    code: "",
    classLevel: "",
    formMaster: "",
  });

  const handleOpenModal = (item = null) => {
    setEditItem(item);
    setForm(item || { name: "", code: "", classLevel: "", formMaster: "" });
    setShowModal(true);
  };

  const handleSave = () => {
    if (editItem) {
      setSubjects(subjects.map(s => s.id === editItem.id ? form : s));
    } else {
      setSubjects([...subjects, { ...form, id: subjects.length + 1 }]);
    }
    setShowModal(false);
  };

  const handleDelete = (id) => {
    setSubjects(subjects.filter(s => s.id !== id));
  };

  return (
    <SidebarLayout>
    <div className="p-6">
      
      {/* PAGE HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold text-gray-700">Subject Management</h1>
        <button
          onClick={() => handleOpenModal()}
          className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg shadow"
        >
          <Plus size={18} /> Add Subject
        </button>
      </div>

      {/* SEARCH BAR */}
      <div className="flex items-center gap-2 bg-white rounded-lg p-3 border w-full max-w-md">
        <Search size={18} className="text-gray-400" />
        <input
          type="text"
          placeholder="Search subject..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="outline-none w-full"
        />
      </div>

      {/* SUBJECT TABLE */}
      <div className="mt-6 bg-white shadow rounded-lg overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-100 text-gray-600">
            <tr>
              <th className="py-3 px-4">#</th>
              <th className="py-3 px-4">Subject Name</th>
              <th className="py-3 px-4">Subject Code</th>
              <th className="py-3 px-4">Class Level</th>
              <th className="py-3 px-4">Form Master</th>
              <th className="py-3 px-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {subjects
              .filter(s => s.name.toLowerCase().includes(search.toLowerCase()))
              .map((subject, index) => (
                <tr
                  key={subject.id}
                  className="border-t hover:bg-gray-50 transition"
                >
                  <td className="py-3 px-4">{index + 1}</td>
                  <td className="py-3 px-4">{subject.name}</td>
                  <td className="py-3 px-4">{subject.code}</td>
                  <td className="py-3 px-4">{subject.classLevel}</td>
                  <td className="py-3 px-4">{subject.formMaster}</td>
                  <td className="py-3 px-4 flex gap-3">
                    <button
                      onClick={() => handleOpenModal(subject)}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      <Pencil size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(subject.id)}
                      className="text-red-600 hover:text-red-800"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
      <div className="flex justify-end mt-4">
        <button className="px-3 py-1 border rounded-l-lg">Prev</button>
        <button className="px-3 py-1 border-t border-b">1</button>
        <button className="px-3 py-1 border rounded-r-lg">Next</button>
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center p-6">
          <div className="bg-white w-full max-w-md rounded-lg shadow p-6 relative">
            
            <button
              onClick={() => setShowModal(false)}
              className="absolute right-4 top-4 text-gray-500 hover:text-gray-800"
            >
              <X />
            </button>

            <h2 className="text-xl font-semibold text-gray-700 mb-4">
              {editItem ? "Edit Subject" : "Add Subject"}
            </h2>

            {/* FORM */}
            <div className="space-y-4">
              <div>
                <label className="text-gray-600">Subject Name</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full p-2 border rounded mt-1"
                />
              </div>

              <div>
                <label className="text-gray-600">Subject Code</label>
                <input
                  type="text"
                  value={form.code}
                  onChange={(e) => setForm({ ...form, code: e.target.value })}
                  className="w-full p-2 border rounded mt-1"
                />
              </div>

              <div>
                <label className="text-gray-600">Class Level</label>
                <select
                  value={form.classLevel}
                  onChange={(e) =>
                    setForm({ ...form, classLevel: e.target.value })
                  }
                  className="w-full p-2 border rounded mt-1"
                >
                  <option value="">Select Class</option>
                  <option value="JSS1">JSS1</option>
                  <option value="JSS2">JSS2</option>
                  <option value="JSS3">JSS3</option>
                  <option value="SS1">SS1</option>
                  <option value="SS2">SS2</option>
                  <option value="SS3">SS3</option>
                </select>
              </div>

              <div>
                <label className="text-gray-600">Form Master</label>
                <select
                  value={form.formMaster}
                  onChange={(e) =>
                    setForm({ ...form, formMaster: e.target.value })
                  }
                  className="w-full p-2 border rounded mt-1"
                >
                  <option value="">Select Form Master</option>
                  <option value="Mr. John Doe">Mr. John Doe</option>
                  <option value="Ms. Jane Smith">Ms. Jane Smith</option>
                  <option value="Dr. Albert Newton">Dr. Albert Newton</option>
                  <option value="Dr. Aisha Bello">Dr. Aisha Bello</option>
                </select>
              </div> 

              <button
                onClick={handleSave}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg shadow mt-4"
              >
                Save Subject
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
    </SidebarLayout>
  );
}
