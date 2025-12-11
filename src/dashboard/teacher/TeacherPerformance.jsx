import React, { useState } from "react";
import TeacherSidebar from "../../Component/TeacherSidebar";
import { FileSearch, Download } from "lucide-react";

export default function Performance() {
  const [studentId, setStudentId] = useState("");
  const [session, setSession] = useState("");
  const [term, setTerm] = useState("");
  const [showTranscript, setShowTranscript] = useState(false);

  const mockStudent = {
    name: "John Emmanuel",
    class: "SS2",
    admissionNo: "STU-1029",
    gender: "Male",
  };

  const mockResults = [
    { subject: "Mathematics", ca: 25, exam: 65 },
    { subject: "English Language", ca: 22, exam: 60 },
    { subject: "Physics", ca: 20, exam: 58 },
    { subject: "Chemistry", ca: 18, exam: 55 },
    { subject: "Biology", ca: 24, exam: 62 },
    { subject: "Civic Education", ca: 26, exam: 68 },
  ];

  // Calculate totals & grades
  const getGrade = (score) => {
    if (score >= 75) return "A";
    if (score >= 65) return "B";
    if (score >= 55) return "C";
    if (score >= 45) return "D";
    return "F";
  };

  const getRemark = (grade) => {
    if (grade === "A" || grade === "B") return "Excellent";
    if (grade === "C") return "Good";
    if (grade === "D") return "Pass";
    return "Fail";
  };

  return (
    <TeacherSidebar>
      <div className="p-6">

        {/* HEADER */}
        <h1 className="text-2xl font-bold text-gray-700 flex items-center gap-2 mb-6">
          <FileSearch size={28} className="text-blue-600" /> Transcript Preview
        </h1>

        {/* SEARCH CARD */}
        <div className="bg-white p-6 rounded-xl shadow max-w-8xl mb-6">
          <h2 className="text-lg font-semibold text-gray-700 mb-4">Find Student Transcript</h2>

          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="text-gray-600 font-medium text-sm">Student Admission No.</label>
              <input
                type="text"
                className="w-full mt-1 p-3 rounded-lg border bg-gray-50"
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
                placeholder="Enter ID"
              />
            </div>

            <div>
              <label className="text-gray-600 font-medium text-sm">Academic Session</label>
              <select
                className="w-full mt-1 p-3 rounded-lg border bg-gray-50"
                value={session}
                onChange={(e) => setSession(e.target.value)}
              >
                <option value="">Select Session</option>
                <option>2023/2024</option>
                <option>2024/2025</option>
              </select>
            </div>

            <div>
              <label className="text-gray-600 font-medium text-sm">Term</label>
              <select
                className="w-full mt-1 p-3 rounded-lg border bg-gray-50"
                value={term}
                onChange={(e) => setTerm(e.target.value)}
              >
                <option value="">Select Term</option>
                <option>1st Term</option>
                <option>2nd Term</option>
                <option>3rd Term</option>
              </select>
            </div>
          </div>

          <button
            onClick={() => setShowTranscript(true)}
            className="mt-4 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow"
          >
            Preview Transcript
          </button>
        </div>

        {/* TRANSCRIPT BOX */}
        {showTranscript && (
          <div className="bg-white p-6 rounded-xl shadow-lg mt-6">

            {/* HEADER SECTION */}
            <div className="border-b pb-4 mb-4">
              <h2 className="text-xl font-semibold text-gray-700">Transcript</h2>
              <p className="text-gray-500">{session} - {term}</p>
            </div>

            {/* STUDENT INFO */}
            <div className="grid md:grid-cols-4 gap-4 mb-6">
              <div>
                <p className="text-sm text-gray-500">Student Name</p>
                <p className="font-semibold">{mockStudent.name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Admission No.</p>
                <p className="font-semibold">{mockStudent.admissionNo}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Class</p>
                <p className="font-semibold">{mockStudent.class}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Gender</p>
                <p className="font-semibold">{mockStudent.gender}</p>
              </div>
            </div>

            {/* RESULTS TABLE */}
            <table className="w-full border">
              <thead className="bg-gray-100">
                <tr>
                  <th className="border px-3 py-2 text-left">Subject</th>
                  <th className="border px-3 py-2 text-center">CA (40)</th>
                  <th className="border px-3 py-2 text-center">Exam (60)</th>
                  <th className="border px-3 py-2 text-center">Total</th>
                  <th className="border px-3 py-2 text-center">Grade</th>
                  <th className="border px-3 py-2 text-center">Remark</th>
                </tr>
              </thead>

              <tbody>
                {mockResults.map((item, i) => {
                  const total = item.ca + item.exam;
                  const grade = getGrade(total);
                  const remark = getRemark(grade);

                  return (
                    <tr key={i} className="hover:bg-gray-50">
                      <td className="border px-3 py-2">{item.subject}</td>
                      <td className="border px-3 py-2 text-center">{item.ca}</td>
                      <td className="border px-3 py-2 text-center">{item.exam}</td>
                      <td className="border px-3 py-2 text-center font-semibold">{total}</td>
                      <td className="border px-3 py-2 text-center font-semibold">{grade}</td>
                      <td className="border px-3 py-2 text-center">{remark}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            {/* DOWNLOAD BUTTON */}
            <div className="mt-6 flex justify-end">
              <button className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg shadow">
                <Download size={20} /> Download Transcript
              </button>
            </div>
          </div>
        )}
      </div>
    </TeacherSidebar>
  );
}

