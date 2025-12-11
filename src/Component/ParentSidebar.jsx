import React, { useState } from "react";
import { NavLink } from 'react-router-dom'
import {
  Home,
  BookOpen,
  Calendar,
  DollarSign,
  CheckSquare,
  FileText,
  
} from "lucide-react";

export default function ParentSidebar({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [openMenus, setOpenMenus] = useState({})
  
 const toggleMenu = (key) => setOpenMenus((p) => ({ ...p, [key]: !p[key] }))

  const menuItems = [
    { label: "Dashboard", icon: <Home size={18} />, path: "/parentdashboard" },
    { label: "Award performance", icon: <BookOpen size={18} />, path: "/award-performance" },
    { label: "Attendance monitoring", icon: <Calendar size={18} />, path: "/attendance-monitoring" },
    { label: "Fee payment interface", icon: <DollarSign size={18} />, path: "/parent-fee" },
    { label: "Communication center", icon: <FileText size={18} />, path: "/parent-message" },
    { label: "Progress tracking", icon: <CheckSquare size={18} />, path: "/parent-progress" },

  ];

  return (
    <>
      <div className="flex">
        <aside
          className={`bg-linear-to-b from-slate-900 via-slate-800 to-slate-900 text-white w-64 h-screen shrink-0 transition-transform duration-300 shadow-2xl ${sidebarOpen ? "translate-x-0" : "-translate-x-64"
            } md:translate-x-0`}
        >
          <div className="flex items-center justify-between px-5 py-5 border-b border-slate-700/50 bg-slate-950/40">
            <h1 className="text-lg font-bold bg-linear-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">CoreSkool</h1>
            <button
              className="md:hidden text-slate-400 hover:text-white transition"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              ✕
            </button>
          </div>

          <nav className="mt-4 px-3">
            {menuItems.map((item, idx) => (
              <NavLink
                key={idx}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 mb-2 rounded-lg transition-all duration-200 text-sm font-medium ${isActive
                    ? 'bg-linear-to-r from-cyan-500/30 to-blue-500/30 text-cyan-300 border-l-2 border-cyan-400 pl-2.5'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-300/20'
                  }`
                }
              >
                <span className={`transition-colors`}>
                  {item.icon}
                </span>
                {item.label}
              </NavLink>
            ))}

          </nav>
        </aside>

        <main className="flex-1 bg-gray-100 min-h-screen p-6">
          {children}
        </main>
      </div>
    </>
  );
}
