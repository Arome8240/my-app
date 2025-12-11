// import React, { useState } from "react";
// import SidebarLayout from "../../Component/Sidebar";
// import { PlusCircle, FileList, Pencil, Trash2 } from "lucide-react";

// export default function QuestionBankPage() {
//   const [showCreateForm, setShowCreateForm] = useState(false);
//   const [questions, setQuestions] = useState([
//     {
//       id: 1,
//       question: "What is the capital of France?",
//       optionA: "Berlin",
//       optionB: "Madrid",
//       optionC: "Paris",
//       optionD: "Lisbon",
//       correct: "Paris",
//       subject: "Geography"
//     }
//   ]);

//   const [formData, setFormData] = useState({
//     question: "",
//     optionA: "",
//     optionB: "",
//     optionC: "",
//     optionD: "",
//     correct: "",
//     subject: ""
//   });

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const addQuestion = () => {
//     const { question, optionA, optionB, optionC, optionD, correct, subject } = formData;
//     if (!question || !optionA || !optionB || !optionC || !optionD || !correct || !subject) return;

//     const newQ = { id: Date.now(), ...formData };
//     setQuestions([...questions, newQ]);

//     setFormData({
//       question: "",
//       optionA: "",
//       optionB: "",
//       optionC: "",
//       optionD: "",
//       correct: "",
//       subject: ""
//     });

//     setShowCreateForm(false);
//   };

//   return (
//     <SidebarLayout>
//     <div className="p-6 w-full">
//       <h1 className="text-2xl font-bold mb-4">Question Bank (CBT)</h1>

//       {/* Toggle Add Question Form */}
//       <button
//         onClick={() => setShowCreateForm(!showCreateForm)}
//         className="bg-blue-600 text-white px-4 py-2 rounded-md flex items-center gap-2 hover:bg-blue-700"
//       >
//         <PlusCircle size={18} />
//         {showCreateForm ? "Close Form" : "Add Question"}
//       </button>

//       {/* Add Question Form */}
//       {showCreateForm && (
//         <div className="mt-5 p-5 bg-white shadow-md rounded-lg border">
//           <h2 className="text-lg font-semibold mb-4">Create New Question</h2>

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             <input
//               name="subject"
//               value={formData.subject}
//               onChange={handleChange}
//               type="text"
//               placeholder="Subject"
//               className="border p-2 rounded-md w-full"
//             />

//             <textarea
//               name="question"
//               value={formData.question}
//               onChange={handleChange}
//               placeholder="Enter Question"
//               className="border p-2 rounded-md w-full h-24"
//             />

//             <input
//               name="optionA"
//               value={formData.optionA}
//               onChange={handleChange}
//               type="text"
//               placeholder="Option A"
//               className="border p-2 rounded-md w-full"
//             />

//             <input
//               name="optionB"
//               value={formData.optionB}
//               onChange={handleChange}
//               type="text"
//               placeholder="Option B"
//               className="border p-2 rounded-md w-full"
//             />

//             <input
//               name="optionC"
//               value={formData.optionC}
//               onChange={handleChange}
//               type="text"
//               placeholder="Option C"
//               className="border p-2 rounded-md w-full"
//             />

//             <input
//               name="optionD"
//               value={formData.optionD}
//               onChange={handleChange}
//               type="text"
//               placeholder="Option D"
//               className="border p-2 rounded-md w-full"
//             />

//             <input
//               name="correct"
//               value={formData.correct}
//               onChange={handleChange}
//               type="text"
//               placeholder="Correct Answer"
//               className="border p-2 rounded-md w-full"
//             />
//           </div>

//           <button
//             onClick={addQuestion}
//             className="mt-4 bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
//           >
//             Save Question
//           </button>
//         </div>
//       )}

//       {/* Question List */}
//       <div className="mt-8">
//         <h2 className="text-xl font-semibold mb-3 flex items-center gap-2">
//           <FileList size={20} /> Question List
//         </h2>

//         <div className="bg-white border shadow-md rounded-lg p-4 overflow-x-auto">
//           <table className="w-full text-left">
//             <thead>
//               <tr className="border-b bg-gray-100">
//                 <th className="p-3">Subject</th>
//                 <th className="p-3">Question</th>
//                 <th className="p-3">Correct Answer</th>
//                 <th className="p-3 text-center">Actions</th>
//               </tr>
//             </thead>

//             <tbody>
//               {questions.map((q) => (
//                 <tr key={q.id} className="border-b hover:bg-gray-50">
//                   <td className="p-3">{q.subject}</td>
//                   <td className="p-3">{q.question}</td>
//                   <td className="p-3">{q.correct}</td>

//                   <td className="p-3 text-center flex gap-3 justify-center">
//                     <button className="text-blue-600 hover:text-blue-800">
//                       <Pencil size={18} />
//                     </button>

//                     <button className="text-red-600 hover:text-red-800">
//                       <Trash2 size={18} />
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//     </SidebarLayout>
//   );
// }
