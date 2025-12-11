// import React, { useState } from "react";
// import SidebarLayout from "../../Component/Sidebar";

// import { PlusCircle, FileText, Pencil, Trash2 } from "lucide-react";

// export default function CbtManagement() {
//   const [showCreateForm, setShowCreateForm] = useState(false);
//   const [exams, setExams] = useState([
//     { id: 1, title: "Mathematics CBT", subject: "Mathematics", duration: "45 mins" },
//     { id: 2, title: "English Language Test", subject: "English", duration: "40 mins" }
//   ]);

//   const [formData, setFormData] = useState({
//     title: "",
//     subject: "",
//     duration: ""
//   });

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const createExam = () => {
//     if (!formData.title || !formData.subject || !formData.duration) return;

//     const newExam = {
//       id: Date.now(),
//       ...formData
//     };

//     setExams([...exams, newExam]);
//     setFormData({ title: "", subject: "", duration: "" });
//     setShowCreateForm(false);
//   };

//   return (
//     <SidebarLayout>
//       <div className="p-6 w-full">

//         {/* Toggle Create Exam Form */}
//         <button
//           onClick={() => setShowCreateForm(!showCreateForm)}
//           className="bg-blue-600 text-white px-4 py-2 rounded-md flex items-center gap-2 hover:bg-blue-700"
//         >
//           <PlusCircle size={18} />
//           {showCreateForm ? "Close Form" : "Create Exam"}
//         </button>

//         {/* Create Exam Form */}
//         {showCreateForm && (
//           <div className="mt-5 p-5 bg-white shadow-md rounded-lg border">
//             <h2 className="text-lg font-semibold mb-4">Create New Exam</h2>

//             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//               <input
//                 name="title"
//                 value={formData.title}
//                 onChange={handleChange}
//                 type="text"
//                 placeholder="Exam Title"
//                 className="border p-2 rounded-md w-full"
//               />

//               <input
//                 name="subject"
//                 value={formData.subject}
//                 onChange={handleChange}
//                 type="text"
//                 placeholder="Subject"
//                 className="border p-2 rounded-md w-full"
//               />

//               <input
//                 name="duration"
//                 value={formData.duration}
//                 onChange={handleChange}
//                 type="text"
//                 placeholder="Duration (e.g., 45 mins)"
//                 className="border p-2 rounded-md w-full"
//               />
//             </div>

//             <button
//               onClick={createExam}
//               className="mt-4 bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
//             >
//               Save Exam
//             </button>
//           </div>
//         )}

//         {/* Exam List */}
//         <div className="mt-8">
//           <h2 className="text-xl font-semibold mb-3 flex items-center gap-2">
//             <FileText size={20} /> Exam List
//           </h2>

//           <div className="bg-white border shadow-md rounded-lg p-4 overflow-x-auto">
//             <table className="w-full text-left">
//               <thead>
//                 <tr className="border-b bg-gray-100">
//                   <th className="p-3">Title</th>
//                   <th className="p-3">Subject</th>
//                   <th className="p-3">Duration</th>
//                   <th className="p-3 text-center">Actions</th>
//                 </tr>
//               </thead>

//               <tbody>
//                 {exams.map((exam) => (
//                   <tr key={exam.id} className="border-b hover:bg-gray-50">
//                     <td className="p-3">{exam.title}</td>
//                     <td className="p-3">{exam.subject}</td>
//                     <td className="p-3">{exam.duration}</td>

//                     <td className="p-3 text-center flex gap-3 justify-center">
//                       <button className="text-blue-600 hover:text-blue-800">
//                         <Pencil size={18} />
//                       </button>

//                       <button className="text-red-600 hover:text-red-800">
//                         <Trash2 size={18} />
//                       </button>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>

//             </table>
//           </div>
//         </div>

//       </div>
//     </SidebarLayout>
//   );
// }
