import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import {
  Home,
  Users,
  BookOpen,
  ClipboardList,
  Calendar,
  MessageSquare,
  TrendingUp,
  DollarSign,
  BookText,
  LibraryBig,
  ChevronDown,
} from 'lucide-react'

export default function SidebarLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [openMenus, setOpenMenus] = useState({})

  const toggleMenu = (key) => setOpenMenus((p) => ({ ...p, [key]: !p[key] }))

  const menuItems = [
    { label: 'Dashboard', icon: <Home size={18} />, path: '/dashboard' },
    { label: 'User Management', icon: <Users size={18} />, path: '/usermanagement' },
    { label: 'Academic Management', icon: <BookOpen size={18} />, subItems: ['Class Management', 'Subject Management', 'Timetable Builder'] },
    { label: 'Exam & Results', icon: <ClipboardList size={18} />, subItems: ['Exam Creation', 'Result Entry', 'Bulk Upload', 'Transcript Preview'] },
    { label: 'Attendance', icon: <Calendar size={18} />, subItems: ['Daily Attendance', 'Bulk Entry', 'Calendar View', 'Attendance Report'] },
    { label: 'Messaging Center', icon: <MessageSquare size={18} />, subItems: ['In-app Messages', 'Bulk Messaging', 'Scheduled Messages'] },
    { label: 'Promotion Management', icon: <TrendingUp size={18} />, subItems: ['Promotion Interface', 'Bulk Processing', 'Rollback'] },
    { label: 'Financial Management', icon: <DollarSign size={18} />, subItems: ['Fee Structure', 'Invoice Generation', 'Reports'] },
    { label: 'CBT Management', icon: <BookText size={18} />, subItems: ['CBT Management','Manage Exams', 'Question Bank', 'Students'] },
    { label: 'Library Management', icon: <LibraryBig size={18} />, subItems: ['Fee Structure', 'Invoice Generation', 'Reports'] },
  ]

  const subRoutes = {
    'User Management': '/usermanagement',
    'Class Management': '/class-management',
    'Subject Management': '/subject-management',
    'Timetable Builder': '/timetable-builder',
    'Exam Creation': '/exam-creation',
    'Result Entry': '/result-entry',
    'Bulk Upload': '/bulk-upload',
    'Transcript Preview': '/transcript-preview',
    'Daily Attendance': '/daily-attendance',
    'Bulk Entry': '/bulk-entry',
    'Calendar View': '/calendar-view-attendance',
    'Attendance Report': '/attendance-report',
    'In-app Messages': '/in-app-messages',
    'Bulk Messaging': '/bulk-messaging',
    'Scheduled Messages': '/scheduled-messages',
    'Promotion Interface': '/promotion',
    'Bulk Processing': '/bulk-processing',
    'Rollback': '/rollback',
    'Fee Structure': '/fee-structure',
    'Invoice Generation': '/invoice-generation',
    'Reports': '/financial-reports',
    'CBT Management': '/cbt-management',
    'Manage Exams': '/manage-exams',
    'Question Bank': '/question-bank',
    'Students': '/cbt-students',  
    'Library Management': '/library-management',

  }

  return (
    <div className="flex h-screen bg-gray-50">
      <aside
        className={`bg-linear-to-b from-slate-900 via-slate-800 to-slate-900 text-white w-64 shrink-0 transition-transform duration-300 shadow-2xl ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-64'
        } md:translate-x-0`}
      >
        <div className="flex items-center justify-between px-5 py-5 border-b border-slate-700/50 bg-slate-950/40">
          <h1 className="text-lg font-bold bg-linear-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">CoreSkool</h1>
          <button className="md:hidden text-slate-400 hover:text-white transition" onClick={() => setSidebarOpen(!sidebarOpen)}>✕</button>
        </div>

        <nav className="mt-4 px-3">
          {menuItems.map((item, idx) => (
            <div key={idx} className="mb-1">
              {item.subItems ? (
                <>
                  <button
                    className={`flex items-center w-full px-4 py-2.5 text-slate-300 hover:text-white rounded-lg transition-all duration-200 justify-between text-sm font-medium ${
                      openMenus[item.label] ? 'bg-slate-700/40 text-white' : 'hover:bg-slate-700/30'
                    }`}
                    onClick={() => toggleMenu(item.label)}
                  >
                    <span className="flex items-center gap-3">
                      <span className="text-cyan-400 group-hover:text-cyan-300 transition">{item.icon}</span>
                      {item.label}
                    </span>
                    <ChevronDown size={16} className={`transition-transform duration-200 ${openMenus[item.label] ? 'rotate-180' : ''}`} />
                  </button>

                  {openMenus[item.label] && (
                    <div className="ml-2 mt-2 space-y-1 border-l-2 border-slate-700/50 pl-3">
                      {item.subItems.map((sub, i) => (
                        subRoutes[sub] ? (
                          <NavLink
                            key={i}
                            to={subRoutes[sub]}
                            className={({ isActive }) =>
                              `block px-3 py-2 rounded-md transition-all duration-200 text-xs font-medium ${
                                isActive
                                  ? 'bg-linear-to-r from-cyan-500/30 to-blue-500/30 text-cyan-300 border-l-2 border-cyan-400 pl-2.5'
                                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/20'
                              }`
                            }
                          >
                            {sub}
                          </NavLink>
                        ) : (
                          <a
                            key={i}
                            href="#"
                            className="block px-3 py-2 text-xs font-medium text-slate-400 hover:text-slate-200 hover:bg-slate-700/20 rounded-md transition-all duration-200"
                          >
                            {sub}
                          </a>
                        )
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <NavLink
                  to={item.path || '#'}
                  className={({ isActive }) =>
                    `flex items-center w-full px-4 py-2.5 text-slate-300 hover:text-white rounded-lg transition-all duration-200 text-sm font-medium ${
                      isActive ? 'bg-slate-700/40 text-white' : 'hover:bg-slate-700/30'
                    }`
                  }
                >
                  <span className="flex items-center gap-3">
                    <span className="text-cyan-400 group-hover:text-cyan-300 transition">{item.icon}</span>
                    {item.label}
                  </span>
                </NavLink>
              )}
            </div>
          ))}
        </nav>
      </aside>

      <div className="flex-1 flex flex-col overflow-auto">
        <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4 flex justify-between items-center">
          <button className="md:hidden text-slate-600 hover:text-slate-800 transition" onClick={() => setSidebarOpen(!sidebarOpen)}>☰</button>
          <h2 className="text-lg font-semibold text-slate-800">Admin Panel</h2>
        </header>

        <main className="p-6">{children}</main>
      </div>
    </div>
  )
}
