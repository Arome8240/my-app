import React, { useState } from "react";
import SidebarLayout from "../../Component/Sidebar";

import { FiSearch, FiMail } from "react-icons/fi";

const messagesData = [
  { id: 1, sender: "Principal", subject: "School Event Update", date: "2025-11-18", read: false },
  { id: 2, sender: "Math Teacher", subject: "Assignment Reminder", date: "2025-11-17", read: true },
  { id: 3, sender: "Admin", subject: "Fee Payment Reminder", date: "2025-11-16", read: false },
  { id: 4, sender: "Science Teacher", subject: "Lab Safety Rules", date: "2025-11-15", read: true },
];

const InAppMessages = () => {
  const [messages, setMessages] = useState(messagesData);
  const [search, setSearch] = useState("");
  const [selectedMessage, setSelectedMessage] = useState(null);

  const filteredMessages = messages.filter(
    (msg) =>
      msg.sender.toLowerCase().includes(search.toLowerCase()) ||
      msg.subject.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <SidebarLayout>
    <div className="flex flex-col md:flex-row h-screen bg-gray-100">
      {/* Sidebar / Message List */}
      <div className="w-full md:w-1/3 bg-white shadow-md p-4 overflow-y-auto">
        <h2 className="text-xl font-semibold mb-4">Inbox</h2>
        <div className="mb-4 flex items-center">
          <FiSearch className="mr-2 text-gray-400" />
          <input
            type="text"
            placeholder="Search messages..."
            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <ul>
          {filteredMessages.map((msg) => (
            <li
              key={msg.id}
              onClick={() => setSelectedMessage(msg)}
              className={`cursor-pointer p-3 mb-2 rounded-md hover:bg-blue-50 flex justify-between items-center ${
                !msg.read ? "bg-blue-100 font-medium" : "bg-gray-50"
              }`}
            >
              <div>
                <p className="text-sm">{msg.sender}</p>
                <p className="text-gray-700">{msg.subject}</p>
              </div>
              <span className="text-xs text-gray-500">{msg.date}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Message Preview */}
      <div className="flex-1 p-6 overflow-y-auto">
        {selectedMessage ? (
          <div>
            <h2 className="text-2xl font-semibold mb-2">{selectedMessage.subject}</h2>
            <p className="text-gray-500 mb-4">
              From: <span className="font-medium">{selectedMessage.sender}</span> | Date:{" "}
              {selectedMessage.date}
            </p>
            <div className="bg-white p-4 rounded-md shadow-sm">
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nec est a dolor
                mollis facilisis. Curabitur at libero eget eros tristique pretium. Duis efficitur
                tellus et libero hendrerit, nec commodo metus posuere.
              </p>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center h-full text-gray-400">
            <FiMail className="text-6xl mr-4" />
            <p>Select a message to view details</p>
          </div>
        )}
      </div>
    </div>
    </SidebarLayout>
  );
};

export default InAppMessages;
