import React from "react";

export default function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8">
        <h2 className="text-3xl font-bold text-center mb-6">Login</h2>

        <form className="space-y-5">
          <div>
            <label className="text-sm font-medium">Email/Phone/Matric</label>
            <input
              type="email"
              className="w-full p-3 mt-1 border rounded-lg focus:ring focus:border-blue-500 outline-none"
              placeholder="Enter email/phone/matric"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Password</label>
            <input
              type="password"
              className="w-full p-3 mt-1 border rounded-lg focus:ring focus:border-blue-500 outline-none"
              placeholder="Enter password"
            />
          </div>

          <div className="flex justify-between items-center text-sm">
            <a className="text-blue-600 hover:underline" href="#">
              Forgot Password?
            </a>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
          >
            Login
          </button>

          <p className="text-center text-sm mt-4">
            Don’t have an account?{" "}
            <a className="text-blue-600 font-medium hover:underline" href="/registration">
              Register
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}
