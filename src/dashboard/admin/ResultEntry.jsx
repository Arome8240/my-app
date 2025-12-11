import SidebarLayout from "../../Component/Sidebar";

import React, { useState } from "react";
import { Loader2, Plus, Save } from "lucide-react";

const ResultEntry = () => {
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedStudent, setSelectedStudent] = useState("");
  const [subject, setSubject] = useState("");
  const [assignment, setAssignment] = useState("");
  const [test1, setTest1] = useState("");
  const [test2, setTest2] = useState("");
  const [exam, setExam] = useState("");
  const [total, setTotal] = useState("");
  const [grade, setGrade] = useState("");
  const [position, setPosition] = useState("");
  const [remark, setRemark] = useState("");
  const [loading, setLoading] = useState(false);

  const [results, setResults] = useState([]);

  const classList = ["JSS1", "JSS2", "JSS3", "SS1", "SS2", "SS3"];
  const students = ["John Doe", "Sarah Musa", "Michael Okon", "Aisha Yusuf"];
  const subjects = ["Mathematics", "English", "Biology", "Chemistry", "Economics"];

  const getGrade = (sc) => {
    if (sc >= 75) return "A";
    if (sc >= 65) return "B";
    if (sc >= 50) return "C";
    if (sc >= 45) return "D";
    return "F";
  };

  // Calculate total automatically
  React.useEffect(() => {
    const a = Number(assignment) || 0;
    const t1 = Number(test1) || 0;
    const t2 = Number(test2) || 0;
    const ex = Number(exam) || 0;
    setTotal(a + t1 + t2 + ex);
  }, [assignment, test1, test2, exam]);

  const addResult = () => {
    if (!selectedClass || !selectedStudent || !subject || !assignment || !test1 || !test2 || !exam || !grade || !position || !remark) return;

    const newResult = {
      className: selectedClass,
      student: selectedStudent,
      subject,
      assignment,
      test1,
      test2,
      exam,
      total,
      grade,
      position,
      remark,
    };

    setResults([...results, newResult]);

    // Reset
    setSubject("");
    setAssignment("");
    setTest1("");
    setTest2("");
    setExam("");
    setTotal("");
    setGrade("");
    setPosition("");
    setRemark("");
  };

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      alert("Results submitted successfully!");
      setResults([]);
    }, 1500);
  };

  return (
     <SidebarLayout>
    <div className="p-6">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">
        📝 Exam Result Entry
      </h2>

      {/* Form Section */}
      <div className="bg-white rounded-xl shadow p-6 mb-6">

        {/* Select Class & Student */}
        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <label className="text-sm font-medium text-gray-700">Select Class</label>
            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="mt-1 w-full border rounded-lg px-3 py-2"
            >
              <option value="">Choose Class</option>
              {classList.map((c, i) => (
                <option key={i} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">Select Student</label>
            <select
              value={selectedStudent}
              onChange={(e) => setSelectedStudent(e.target.value)}
              className="mt-1 w-full border rounded-lg px-3 py-2"
            >
              <option value="">Choose Student</option>
              {students.map((s, i) => (
                <option key={i} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">Select Subject</label>
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="mt-1 w-full border rounded-lg px-3 py-2"
            >
              <option value="">Choose Subject</option>
              {subjects.map((s, i) => (
                <option key={i} value={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Score Entry */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          <div>
            <label className="text-sm font-medium text-gray-700">Assignment</label>
            <input
              type="number"
              max="100"
              min="0"
              value={assignment}
              onChange={(e) => setAssignment(e.target.value)}
              className="mt-1 w-full border rounded-lg px-3 py-2"
              placeholder="Assignment Score"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700">Test 1</label>
            <input
              type="number"
              max="100"
              min="0"
              value={test1}
              onChange={(e) => setTest1(e.target.value)}
              className="mt-1 w-full border rounded-lg px-3 py-2"
              placeholder="Test 1 Score"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700">Test 2</label>
            <input
              type="number"
              max="100"
              min="0"
              value={test2}
              onChange={(e) => setTest2(e.target.value)}
              className="mt-1 w-full border rounded-lg px-3 py-2"
              placeholder="Test 2 Score"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700">Exam</label>
            <input
              type="number"
              max="100"
              min="0"
              value={exam}
              onChange={(e) => setExam(e.target.value)}
              className="mt-1 w-full border rounded-lg px-3 py-2"
              placeholder="Exam Score"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700">Total</label>
            <input
              type="number"
              value={total}
              readOnly
              className="mt-1 w-full border rounded-lg px-3 py-2 bg-gray-100"
              placeholder="Total Score"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700">Grade</label>
            <select
              value={grade}
              onChange={(e) => setGrade(e.target.value)}
              className="mt-1 w-full border rounded-lg px-3 py-2"
            >
              <option value="">Select Grade</option>
              <option value="A">A</option>
              <option value="B">B</option>
              <option value="C">C</option>
              <option value="D">D</option>
              <option value="E">E</option>
              <option value="F">F</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700">Position</label>
            <input
              type="text"
              value={position}
              onChange={(e) => setPosition(e.target.value)}
              className="mt-1 w-full border rounded-lg px-3 py-2"
              placeholder="Position"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700">Remark</label>
            <input
              type="text"
              value={remark}
              onChange={(e) => setRemark(e.target.value)}
              className="mt-1 w-full border rounded-lg px-3 py-2"
              placeholder="Remark"
            />
          </div>
          {/* Add Button */}
          <div className="flex items-end">
            <button
              onClick={addResult}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2"
            >
              <Plus size={18} /> Add
            </button>
          </div>
        </div>
      </div>

      {/* Results Table */}
      {results.length > 0 && (
        <div className="bg-white rounded-xl shadow p-6">
          <h3 className="text-lg font-semibold mb-4">Results Preview</h3>

          <table className="w-full border">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-2 border">Student</th>
                <th className="p-2 border">Class</th>
                <th className="p-2 border">Subject</th>
                <th className="p-2 border">Assignment</th>
                <th className="p-2 border">Test 1</th>
                <th className="p-2 border">Test 2</th>
                <th className="p-2 border">Exam</th>
                <th className="p-2 border">Total</th>
                <th className="p-2 border">Grade</th>
                <th className="p-2 border">Position</th>
                <th className="p-2 border">Remark</th>
              </tr>
            </thead>

            <tbody>
              {results.map((r, i) => (
                <tr key={i} className="border">
                  <td className="p-2 border">{r.student}</td>
                  <td className="p-2 border">{r.className}</td>
                  <td className="p-2 border">{r.subject}</td>
                  <td className="p-2 border">{r.assignment}</td>
                  <td className="p-2 border">{r.test1}</td>
                  <td className="p-2 border">{r.test2}</td>
                  <td className="p-2 border">{r.exam}</td>
                  <td className="p-2 border font-bold">{r.total}</td>
                  <td className="p-2 border">{r.grade}</td>
                  <td className="p-2 border">{r.position}</td>
                  <td className="p-2 border">{r.remark}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Submit Button */}
          <div className="mt-6 flex justify-end">
            <button
              onClick={handleSubmit}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg flex items-center gap-2"
            >
              {loading ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
              {loading ? "Submitting..." : "Submit Results"}
            </button>
          </div>
        </div>
      )}
    </div>
    </SidebarLayout>
    
  );
};

export default ResultEntry;