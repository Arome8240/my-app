import React, { useState } from "react";
import { Loader2 } from "lucide-react";
import SidebarLayout from "../../Component/Sidebar";
import UserManagement from "./UserManagment";

export default function AddUserModal({ onClose }) {
  const [step, setStep] = useState(1);
  const [role, setRole] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep(3); // success
    }, 1500);
  };

  return (
     <SidebarLayout>
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-xl w-full max-w-lg shadow-xl">
        {/* Close Button */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">
            {step === 1 && "Select User Type"}
            {step === 2 && "Complete Registration"}
            {step === 3 && "Success!"}
          </h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">✖</button>
        </div>

        {/* Step 1: Select Role */}
        {step === 1 && (
          <div className="space-y-4">
            {["Student", "Teacher", "Admin", "Parent", "Cashier", "Exam Officer"].map((r) => (
              <button
                key={r}
                onClick={() => { setRole(r); setStep(2); }}
                className="w-full border px-4 py-3 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition"
              >
                {r}
              </button>
            ))}
          </div>
        )}

        {/* Step 2: Form for all roles */}
        {step === 2 && role === "Admin" && (
          <div className="space-y-4">
            <h3>Admin Fields</h3>
            <input className="w-full border rounded-lg p-3" placeholder="Full Name" name="name" />
            <input className="w-full border rounded-lg p-3" placeholder="Email Address" name="email" type="email" />
            <input className="w-full border rounded-lg p-3" placeholder="Password" name="password" type="password" />
            <input className="w-full border rounded-lg p-3" placeholder="Gender" name="gender" />
            <input className="w-full border rounded-lg p-3" placeholder="Address" name="address" />
            <input className="w-full border rounded-lg p-3" placeholder="Phone Number" name="number" type="tel" />
            <input className="w-full border rounded-lg p-3" placeholder="Profile Picture" name="profile_picture" type="file" />
            <button onClick={handleSubmit} className="w-full bg-blue-600 text-white py-3 rounded-lg flex items-center justify-center gap-2">
              {loading && <Loader2 className="animate-spin" />}
              {loading ? "Creating..." : "Submit"}
            </button>
          </div>
        )}
        {step === 2 && role === "Student" && (
          <div className="space-y-4">
            <h3>Student Fields</h3>
            <input className="w-full border rounded-lg p-3" placeholder="Full Name" name="name" />
            <input className="w-full border rounded-lg p-3" placeholder="Email Address" name="email" type="email" />
            <input className="w-full border rounded-lg p-3" placeholder="Password" name="password" type="password" />
            <input className="w-full border rounded-lg p-3" placeholder="Matric Number" name="matric_no" />
            <input className="w-full border rounded-lg p-3" placeholder="Gender" name="gender" />
            <input className="w-full border rounded-lg p-3" placeholder="Address" name="address" />
            <input className="w-full border rounded-lg p-3" placeholder="Phone Number" name="number" type="tel" />
            <input className="w-full border rounded-lg p-3" placeholder="Class" name="class" />
            <input className="w-full border rounded-lg p-3" placeholder="Parent" name="parent" />
            <input className="w-full border rounded-lg p-3" placeholder="Profile Picture" name="profile_picture" type="file" />
            <button onClick={handleSubmit} className="w-full bg-blue-600 text-white py-3 rounded-lg flex items-center justify-center gap-2">
              {loading && <Loader2 className="animate-spin" />}
              {loading ? "Creating..." : "Submit"}
            </button>
          </div>
        )}
        {step === 2 && role === "Teacher" && (
          <div className="space-y-4">
            <h3>Teacher Fields</h3>
            <input className="w-full border rounded-lg p-3" placeholder="Full Name" name="name" />
            <input className="w-full border rounded-lg p-3" placeholder="Email Address" name="email" type="email" />
            <input className="w-full border rounded-lg p-3" placeholder="Password" name="password" type="password" />
            <input className="w-full border rounded-lg p-3" placeholder="Gender" name="gender" />
            <input className="w-full border rounded-lg p-3" placeholder="Address" name="address" />
            <input className="w-full border rounded-lg p-3" placeholder="Phone Number" name="number" type="tel" />
            <input className="w-full border rounded-lg p-3" placeholder="Profile Picture" name="profile_picture" type="file" />
            <button onClick={handleSubmit} className="w-full bg-blue-600 text-white py-3 rounded-lg flex items-center justify-center gap-2">
              {loading && <Loader2 className="animate-spin" />}
              {loading ? "Creating..." : "Submit"}
            </button>
          </div>
        )}
        {step === 2 && role === "Parent" && (
          <div className="space-y-4">
            <h3>Parent Fields</h3>
            <input className="w-full border rounded-lg p-3" placeholder="Full Name" name="name" />
            <input className="w-full border rounded-lg p-3" placeholder="Email Address" name="email" type="email" />
            <input className="w-full border rounded-lg p-3" placeholder="Password" name="password" type="password" />
            <input className="w-full border rounded-lg p-3" placeholder="Gender" name="gender" />
            <input className="w-full border rounded-lg p-3" placeholder="Address" name="address" />
            <input className="w-full border rounded-lg p-3" placeholder="Phone Number" name="number" type="tel" />
            <input className="w-full border rounded-lg p-3" placeholder="Profile Picture" name="profile_picture" type="file" />
            <button onClick={handleSubmit} className="w-full bg-blue-600 text-white py-3 rounded-lg flex items-center justify-center gap-2">
              {loading && <Loader2 className="animate-spin" />}
              {loading ? "Creating..." : "Submit"}
            </button>
          </div>
        )}
        {step === 2 && role === "Cashier" && (
          <div className="space-y-4">
            <h3>Cashier Fields</h3>
            <input className="w-full border rounded-lg p-3" placeholder="Full Name" name="name" />
            <input className="w-full border rounded-lg p-3" placeholder="Email Address" name="email" type="email" />
            <input className="w-full border rounded-lg p-3" placeholder="Password" name="password" type="password" />
            <input className="w-full border rounded-lg p-3" placeholder="Gender" name="gender" />
            <input className="w-full border rounded-lg p-3" placeholder="Address" name="address" />
            <input className="w-full border rounded-lg p-3" placeholder="Phone Number" name="number" type="tel" />
            <input className="w-full border rounded-lg p-3" placeholder="Profile Picture" name="profile_picture" type="file" />
            <button onClick={handleSubmit} className="w-full bg-blue-600 text-white py-3 rounded-lg flex items-center justify-center gap-2">
              {loading && <Loader2 className="animate-spin" />}
              {loading ? "Creating..." : "Submit"}
            </button>
          </div>
        )}
        {step === 2 && role === "Exam Officer" && (
          <div className="space-y-4">
            <h3>Exam Officer Fields</h3>
            <input className="w-full border rounded-lg p-3" placeholder="Full Name" name="name" />
            <input className="w-full border rounded-lg p-3" placeholder="Email Address" name="email" type="email" />
            <input className="w-full border rounded-lg p-3" placeholder="Password" name="password" type="password" />
            <input className="w-full border rounded-lg p-3" placeholder="Gender" name="gender" />
            <input className="w-full border rounded-lg p-3" placeholder="Address" name="address" />
            <input className="w-full border rounded-lg p-3" placeholder="Phone Number" name="number" type="tel" />
            <input className="w-full border rounded-lg p-3" placeholder="Profile Picture" name="profile_picture" type="file" />
            <button onClick={handleSubmit} className="w-full bg-blue-600 text-white py-3 rounded-lg flex items-center justify-center gap-2">
              {loading && <Loader2 className="animate-spin" />}
              {loading ? "Creating..." : "Submit"}
            </button>
          </div>
        )}

        {/* Step 3: Success */}
        {step === 3 && (
          <div className="text-center p-6">
            <div className="text-green-600 text-5xl mb-4">✓</div>
            <h3 className="text-lg font-semibold mb-2">User Registered Successfully</h3>
            <p className="text-gray-600 mb-4">
              {role} account has been created and activated.
            </p>

            <button
              onClick={onClose}
              className="w-full bg-green-600 text-white py-3 rounded-lg"
            >
              Finish
            </button>
          </div>
        )}
      </div>
    </div>
    </SidebarLayout>
  );
}
