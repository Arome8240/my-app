// src/pages/ScheduledMessages.jsx

import SidebarLayout from "../../Component/Sidebar";
import React, { useState } from "react";

const recipientsOptions = [
  { id: "all_students", label: "All Students" },
  { id: "all_teachers", label: "All Teachers" },
  { id: "class_1", label: "Class 1" },
  { id: "class_2", label: "Class 2" },
  { id: "custom", label: "Custom" },
];

const ScheduledMessages = () => {
  const [recipients, setRecipients] = useState([]);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [customRecipients, setCustomRecipients] = useState("");
  const [scheduledTime, setScheduledTime] = useState("");
  const [scheduledMessages, setScheduledMessages] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const handleRecipientChange = (id) => {
    if (recipients.includes(id)) {
      setRecipients(recipients.filter((r) => r !== id));
    } else {
      setRecipients([...recipients, id]);
    }
  };

  const handleSchedule = () => {
    if (!subject || !message || recipients.length === 0 || !scheduledTime) {
      alert("Please fill all fields and select at least one recipient.");
      return;
    }

    if (editingId) {
      // Update existing message
      setScheduledMessages((prev) =>
        prev.map((msg) =>
          msg.id === editingId
            ? { ...msg, recipients, customRecipients, subject, message, scheduledTime }
            : msg
        )
      );
      setEditingId(null);
    } else {
      // Add new message
      const newMessage = {
        id: Date.now(),
        recipients: [...recipients],
        customRecipients,
        subject,
        message,
        scheduledTime,
      };
      setScheduledMessages([...scheduledMessages, newMessage]);
    }

    // Clear form
    setSubject("");
    setMessage("");
    setRecipients([]);
    setCustomRecipients("");
    setScheduledTime("");
  };

  const handleDelete = (id) => {
    setScheduledMessages(scheduledMessages.filter((msg) => msg.id !== id));
    if (editingId === id) setEditingId(null);
  };

  const handleEdit = (msg) => {
    setEditingId(msg.id);
    setSubject(msg.subject);
    setMessage(msg.message);
    setRecipients(msg.recipients);
    setCustomRecipients(msg.customRecipients);
    setScheduledTime(msg.scheduledTime);
  };

  return (
    <SidebarLayout>
    <div className="max-w-8xl mx-auto p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-6">Schedule Messages</h1>

      {/* Message Form */}
      <div className="bg-white p-6 rounded-md shadow-md mb-6">
        <h2 className="text-lg font-semibold mb-4">
          {editingId ? "Edit Scheduled Message" : "Compose & Schedule Message"}
        </h2>

        {/* Recipients */}
        <div className="mb-4">
          <h3 className="font-medium mb-2">Select Recipients</h3>
          <div className="flex flex-wrap gap-4">
            {recipientsOptions.map((option) => (
              <label
                key={option.id}
                className="flex items-center space-x-2 bg-gray-50 p-2 rounded-md cursor-pointer hover:bg-blue-50"
              >
                <input
                  type="checkbox"
                  checked={recipients.includes(option.id)}
                  onChange={() => handleRecipientChange(option.id)}
                  className="w-4 h-4"
                />
                <span>{option.label}</span>
              </label>
            ))}
          </div>
          {recipients.includes("custom") && (
            <textarea
              placeholder="Enter custom recipients (comma separated emails or IDs)"
              className="w-full p-3 mt-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={customRecipients}
              onChange={(e) => setCustomRecipients(e.target.value)}
            />
          )}
        </div>

        {/* Subject & Message */}
        <input
          type="text"
          placeholder="Subject"
          className="w-full p-3 mb-4 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />
        <textarea
          placeholder="Write your message..."
          className="w-full p-3 mb-4 h-32 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        {/* Schedule Time */}
        <div className="mb-4">
          <label className="block mb-1 font-medium">Scheduled Date & Time</label>
          <input
            type="datetime-local"
            className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={scheduledTime}
            onChange={(e) => setScheduledTime(e.target.value)}
          />
        </div>

        {/* Schedule Button */}
        <div className="flex justify-end gap-2">
          {editingId && (
            <button
              onClick={() => {
                setEditingId(null);
                setSubject("");
                setMessage("");
                setRecipients([]);
                setCustomRecipients("");
                setScheduledTime("");
              }}
              className="px-6 py-2 bg-gray-400 text-white rounded-md hover:bg-gray-500 transition"
            >
              Cancel
            </button>
          )}
          <button
            onClick={handleSchedule}
            className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
          >
            {editingId ? "Update Message" : "Schedule Message"}
          </button>
        </div>
      </div>

      {/* Scheduled Messages List */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Scheduled Messages</h2>
        {scheduledMessages.length === 0 ? (
          <p className="text-gray-500">No messages scheduled yet.</p>
        ) : (
          <ul className="space-y-4">
            {scheduledMessages.map((msg) => (
              <li
                key={msg.id}
                className="bg-white p-4 rounded-md shadow-sm flex justify-between items-start"
              >
                <div>
                  <h3 className="font-semibold">{msg.subject}</h3>
                  <p className="text-gray-600 text-sm mb-1">{msg.message}</p>
                  <p className="text-gray-500 text-sm">
                    Recipients: {msg.recipients.join(", ")}{" "}
                    {msg.customRecipients && `(Custom: ${msg.customRecipients})`}
                  </p>
                  <p className="text-gray-400 text-sm mt-1">
                    Scheduled at: {new Date(msg.scheduledTime).toLocaleString()}
                  </p>
                </div>
                <div className="flex flex-col gap-2 ml-4">
                  <button
                    onClick={() => handleEdit(msg)}
                    className="text-blue-500 hover:text-blue-700 font-semibold"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(msg.id)}
                    className="text-red-500 hover:text-red-700 font-semibold"
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
      </SidebarLayout>
  );
};

export default ScheduledMessages;
