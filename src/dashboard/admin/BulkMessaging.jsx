import React, { useState } from "react";
import SidebarLayout from "../../Component/Sidebar";

const recipientsOptions = [
  { id: "all_students", label: "All Students" },
  { id: "all_teachers", label: "All Teachers" },
  { id: "class_1", label: "Class 1" },
  { id: "class_2", label: "Class 2" },
  { id: "custom", label: "Custom" },
];

const BulkMessaging = () => {
  const [recipients, setRecipients] = useState([]);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [customRecipients, setCustomRecipients] = useState("");
  const [sent, setSent] = useState(false);

  const handleRecipientChange = (id) => {
    if (recipients.includes(id)) {
      setRecipients(recipients.filter(r => r !== id));
    } else {
      setRecipients([...recipients, id]);
    }
  };

  const handleSend = () => {
    if (!subject || !message || recipients.length === 0) {
      alert("Please fill in all fields and select at least one recipient.");
      return;
    }
    setSent(true);
    setSubject("");
    setMessage("");
    setRecipients([]);
    setCustomRecipients("");
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <SidebarLayout>
    <div className="max-w-8xl mx-auto p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-6">Bulk Messaging</h1>

      {sent && (
        <div className="mb-4 p-4 bg-green-100 text-green-800 rounded-md">
          Message sent successfully!
        </div>
      )}

      {/* Recipients */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold mb-2">Select Recipients</h2>
        <div className="flex flex-wrap gap-4">
          {recipientsOptions.map((option) => (
            <label key={option.id} className="flex items-center space-x-2 bg-white p-2 rounded shadow-sm cursor-pointer hover:bg-blue-50">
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
          <div className="mt-2">
            <textarea
              placeholder="Enter custom recipients (comma separated emails or IDs)"
              className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={customRecipients}
              onChange={(e) => setCustomRecipients(e.target.value)}
            />
          </div>
        )}
      </div>

      {/* Message Form */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold mb-2">Message Details</h2>
        <input
          type="text"
          placeholder="Subject"
          className="w-full p-3 mb-4 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />
        <textarea
          placeholder="Write your message..."
          className="w-full p-3 h-40 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>

      {/* Send Button */}
      <div className="flex justify-end">
        <button
          onClick={handleSend}
          className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
        >
          Send Message
        </button>
      </div>

      {/* Preview Recipients */}
      {recipients.length > 0 && (
        <div className="mt-6 bg-white p-4 rounded-md shadow-sm">
          <h3 className="font-semibold mb-2">Selected Recipients:</h3>
          <ul className="list-disc pl-5">
            {recipients.map((r) => (
              <li key={r}>
                {r === "custom" ? `Custom: ${customRecipients || "None"}` : r.replace("_", " ")}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
    </SidebarLayout>
  );
};

export default BulkMessaging;
