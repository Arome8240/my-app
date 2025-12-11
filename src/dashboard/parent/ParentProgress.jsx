import React from "react";
import ParentSidebar from "../../Component/ParentSidebar";

const ParentProgress = () => {
  const progress = [
    { title: "Term 1", performance: "Good", remark: "Consistent progress." },
    { title: "Term 2", performance: "Very Good", remark: "Improved significantly." },
    { title: "Term 3", performance: "Excellent", remark: "Outstanding performance!" },
  ];

  return (
    <ParentSidebar>
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Progress Tracking</h1>

      <div className="space-y-4">
        {progress.map((item, i) => (
          <div key={i} className="bg-white p-5 shadow rounded-xl">
            <h3 className="font-bold text-blue-600">{item.title}</h3>
            <p className="font-semibold">Performance: {item.performance}</p>
            <p className="text-gray-700">{item.remark}</p>
          </div>
        ))}
      </div>
    </div>
    </ParentSidebar>
  );
};

export default ParentProgress;
