import React, { useState } from "react";

export default function RegistrationForm() {
  const [email, setEmail] = useState("");
  const [fullname, setFullname] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");

  const [errors, setErrors] = useState({});

  const validateStep = () => {
    let newErrors = {};

    if (!email.includes("@")) newErrors.email = "Valid email required";
    if (password.length < 8) newErrors.password = "Password must be 8+ characters";
    if (!fullname) newErrors.fullname = "Full name required";
    if (!role) newErrors.role = "Please select a role";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep()) {
      alert("Step 1 Validated — Move to Step 2!");
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-8 space-y-8 ">

      {/* Progress Bar */}
      <div>
        <p className="text-gray-600 mb-2 font-medium">Form completion</p>
        <div className="w-full bg-gray-200 h-2 rounded-full">
          <div className="bg-orange-500 h-2 w-[0%] rounded-full transition"></div>
        </div>

        <div className="flex justify-between mt-4 text-sm font-medium">
          <div className="text-orange-600 text-center">
            <div className="w-7 h-7 mx-auto flex items-center justify-center bg-orange-100 text-orange-700 rounded-full">1</div>
            Basic
          </div>

          <div className="text-gray-400 text-center">
            <div className="w-7 h-7 mx-auto flex items-center justify-center bg-gray-100 rounded-full">2</div>
            Professional
          </div>

          <div className="text-gray-400 text-center">
            <div className="w-7 h-7 mx-auto flex items-center justify-center bg-gray-100 rounded-full">3</div>
            Additional
          </div>
        </div>
      </div>

      {/* Title */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-800">Join the Network</h1>
        <p className="text-gray-500 mt-1">
          Connect with professionals worldwide
        </p>
      </div>

      <hr className="border-gray-200" />

      {/* Section Title */}
      <div className="flex items-center gap-3">
        <div className="w-7 h-7 flex items-center justify-center bg-orange-100 text-orange-600 font-bold rounded-full">
          1
        </div>
        <h2 className="text-xl font-semibold text-gray-800">Basic Information</h2>
      </div>

      {/* Form Fields */}
      <div className="grid md:grid-cols-2 gap-6 pt-4">

        {/* Email */}
        <div className="flex flex-col">
          <label className="font-medium text-gray-700">Email Address *</label>
          <input
            type="email"
            placeholder="your.email@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={`mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:outline-none ${
              errors.email
                ? "border-red-500 focus:ring-red-300"
                : "border-gray-300 focus:ring-blue-300"
            }`}
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email}</p>
          )}
        </div>

        {/* Full Name */}
        <div className="flex flex-col">
          <label className="font-medium text-gray-700">Full Name *</label>
          <input
            type="text"
            placeholder="Jane Doe"
            value={fullname}
            onChange={(e) => setFullname(e.target.value)}
            className={`mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:outline-none ${
              errors.fullname
                ? "border-red-500 focus:ring-red-300"
                : "border-gray-300 focus:ring-blue-300"
            }`}
          />
          {errors.fullname && (
            <p className="text-red-500 text-sm mt-1">{errors.fullname}</p>
          )}
        </div>

        {/* Password */}
        <div className="flex flex-col">
          <label className="font-medium text-gray-700">Password *</label>
          <input
            type="password"
            placeholder="Minimum 8 characters"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={`mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:outline-none ${
              errors.password
                ? "border-red-500 focus:ring-red-300"
                : "border-gray-300 focus:ring-blue-300"
            }`}
          />
          <p className="text-gray-500 text-sm mt-1">
            Use 8+ characters with a mix of letters, numbers & symbols
          </p>
          {errors.password && (
            <p className="text-red-500 text-sm mt-1">{errors.password}</p>
          )}
        </div>

        {/* Role */}
        <div className="flex flex-col">
          <label className="font-medium text-gray-700">Role *</label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className={`mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:outline-none ${
              errors.role
                ? "border-red-500 focus:ring-red-300"
                : "border-gray-300 focus:ring-blue-300"
            }`}
          >
            <option value="">Select your role</option>
            <option value="teacher">Teacher</option>
            <option value="cashier">Cashier</option>
            <option value="exam-officer">Exam Officer</option>            
            <option value="staff">Admin Staff</option>
          </select>
          {errors.role && (
            <p className="text-red-500 text-sm mt-1">{errors.role}</p>
          )}
        </div>

      </div>

      {/* Buttons */}
      <div className="flex justify-between pt-8">
        <button className="px-6 py-2 border border-gray-300 text-gray-600 rounded-lg hover:bg-gray-100">
          Back
        </button>

        <button
          onClick={handleNext}
          className="px-6 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
