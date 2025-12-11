import React, { useState } from "react";
import { Loader2, Plus, Save } from "lucide-react";
import TeacherSidebar from "../../Component/TeacherSidebar";

const TeacherGrades = () => {
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedStudent, setSelectedStudent] = useState("");
  const [subject, setSubject] = useState("");
  const [score, setScore] = useState("");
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

  const addResult = () => {
    if (!selectedClass || !selectedStudent || !subject || !score) return;

    const newResult = {
      className: selectedClass,
      student: selectedStudent,
      subject,
      score,
      grade: getGrade(score),
    };

    setResults([...results, newResult]);

    // Reset
    setSubject("");
    setScore("");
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
    <TeacherSidebar>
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
            <label className="text-sm font-medium text-gray-700">Enter Score</label>
            <input
              type="number"
              max="100"
              min="0"
              value={score}
              onChange={(e) => setScore(e.target.value)}
              className="mt-1 w-full border rounded-lg px-3 py-2"
              placeholder="Score (0 - 100)"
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
                <th className="p-2 border">Score</th>
                <th className="p-2 border">Grade</th>
              </tr>
            </thead>

            <tbody>
              {results.map((r, i) => (
                <tr key={i} className="border">
                  <td className="p-2 border">{r.student}</td>
                  <td className="p-2 border">{r.className}</td>
                  <td className="p-2 border">{r.subject}</td>
                  <td className="p-2 border">{r.score}</td>
                  <td className="p-2 border font-bold">{r.grade}</td>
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
    </TeacherSidebar>
  );
};

export default TeacherGrades;
