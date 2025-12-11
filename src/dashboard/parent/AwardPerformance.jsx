import React from "react";
import ParentSidebar from "../../Component/ParentSidebar";

const WardPerformance = () => {
  const subjects = [
    { subject: "Mathematics", score: 78 },
    { subject: "English", score: 85 },
    { subject: "Physics", score: 72 },
    { subject: "Biology", score: 80 },
    { subject: "Computer Science", score: 92 },
  ];

  return (
    <ParentSidebar>
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Ward Performance</h1>

      <div className="bg-white p-5 shadow rounded-xl">
        <h3 className="text-lg font-bold mb-4">Subject Performance</h3>

        <table className="w-full">
          <thead>
            <tr className="bg-blue-50">
              <th className="p-3 text-left">Subject</th>
              <th className="p-3 text-left">Score</th>
            </tr>
          </thead>
          <tbody>
            {subjects.map((item, i) => (
              <tr key={i} className="border-b hover:bg-gray-50">
                <td className="p-3">{item.subject}</td>
                <td className="p-3 font-semibold">{item.score}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
    </ParentSidebar>
  );
};

export default WardPerformance;
