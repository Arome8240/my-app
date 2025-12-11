import React from "react";
import SidebarLayout from "../../Component/Sidebar";

export default function Messaging() {
  return (
    <SidebarLayout>
      <div className="p-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Messaging Center</h1>
        <p className="text-gray-600">Send and manage messages to users</p>
      </div>
    </SidebarLayout>
  );
}
