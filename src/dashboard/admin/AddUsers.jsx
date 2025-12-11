

import React from "react";
import SidebarLayout from "../../Component/Sidebar";

export default function AddUsers() {
  return (
    <SidebarLayout>
      <div className="p-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Add User</h1>
        <p className="text-gray-600">Use this page to add new users. You can also open the Add User modal from the User Management page.</p>
      </div>
    </SidebarLayout>
  );
}
