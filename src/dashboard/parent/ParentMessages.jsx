import React from "react";
import ParentSidebar from "../../Component/ParentSidebar";

const ParentMessages = () => {
  const messages = [
    { sender: "Class Teacher", message: "Your child is doing well.", date: "Today" },
    { sender: "Admin", message: "PTA meeting holding tomorrow.", date: "Yesterday" },
  ];

  return (
    <ParentSidebar>
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Communication Center</h1>

      <div className="space-y-4">
        {messages.map((msg, i) => (
          <div key={i} className="bg-white p-4 shadow rounded-xl border-l-4 border-blue-600">
            <h3 className="font-bold">{msg.sender}</h3>
            <p className="text-gray-700">{msg.message}</p>
            <p className="text-sm text-gray-500 mt-1">{msg.date}</p>
          </div>
        ))}
      </div>
    </div>
    </ParentSidebar>
  );
};

export default ParentMessages;
