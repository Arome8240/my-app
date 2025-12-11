import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from '../pages/Home'
import Login from '../pages/Login'
import AdminDashboard from '../dashboard/admin/AdminDashboard'
import UserManagement from '../dashboard/admin/UserManagment'
import ClassManagement from '../dashboard/admin/ClassManagement'
import ExamCreation from '../dashboard/admin/ExamCreation'
import DailyAttendance from '../dashboard/admin/DailyAttendance'
import Messaging from '../dashboard/admin/Messaging'
import Promotion from '../dashboard/admin/PromotionManagement'
import ResultEntry from '../dashboard/admin/ResultEntry'
import BulkUpload from '../dashboard/admin/BulkUpload'
import SubjectManagement from '../dashboard/admin/SubjectManagement'
import TimetableBuilder from '../dashboard/admin/TimetableBuilder'
import TranscriptPreview from '../dashboard/admin/TranscriptPreview'
import CalendarViewAttendance from '../dashboard/admin/CalendarViewAttendance'
import AttendanceReport from '../dashboard/admin/AttendanceReport'
import BulkEntry from '../dashboard/admin/BulkEntry'
import InAppMessages from '../dashboard/admin/InAppMessages'
import BulkMessaging from '../dashboard/admin/BulkMessaging'
import ScheduledMessages from '../dashboard/admin/ScheduledMessages'
import BulkProcessing from '../dashboard/admin/BulkProcessing'
import Rollback from '../dashboard/admin/Rollback'
import FinancialReports from '../dashboard/admin/FinancialReports'
import InvoiceGeneration from '../dashboard/admin/InvoiceGeneration'
import FeeStructure from '../dashboard/admin/FeeStructure'
import StudentDashboard from '../dashboard/student/StudentDashboard'
import StudentTimetable from '../dashboard/student/StudentTimetable'
import StudentGrades from '../dashboard/student/StudentGrades'
import AttendanceRecord from '../dashboard/student/StudentAttendance'
import PaymentStatus from '../dashboard/student/StudentPayment'
import StudentAssignment from '../dashboard/student/StudentAssignment'
// import CbtManagement from '../dashboard/admin/CbtManagement'  
// import QuestionBank from '../dashboard/admin/QuestionBank'
import TeacherDashboard from '../dashboard/teacher/TeacherDashboard'
import TeacherClass from '../dashboard/teacher/TeacherClass'
import TeacherAssignment from '../dashboard/teacher/TeacherAssignment'
import TeacherPerformance from '../dashboard/teacher/TeacherPerformance'
import TeacherAttendance from '../dashboard/teacher/TeacherAttendance'
import TeacherSubmission from '../dashboard/teacher/TeacherSubmission'

import ParentDashboard from '../dashboard/parent/ParentDashboard'
import AwardPerformance from '../dashboard/parent/AwardPerformance'
import ParentAttendance from '../dashboard/parent/AttendanceMonitoring'
import ParentFee from '../dashboard/parent/ParentFees'
import ParentMessage from '../dashboard/parent/ParentMessages'
import ParentProgress from '../dashboard/parent/ParentProgress' 

import CashierDashboard from '../dashboard/cashier/CashierDashboard'
import CashierReports from '../dashboard/cashier/CashierReports'
import CashierFeeCollection from '../dashboard/cashier/FeeCollection'
import CashierFeeStructure from '../dashboard/cashier/CashierFeeStructure'
import CashierPaymentHistory from '../dashboard/cashier/CashierPaymentHistory'
import CashierInvoices from '../dashboard/cashier/CashierInvoices'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/admindashboard" element={<AdminDashboard />} />
      <Route path="/usermanagement" element={<UserManagement />} />
      <Route path="/class-management" element={<ClassManagement />} />
      <Route path="/exam-creation" element={<ExamCreation />} />
      <Route path="/daily-attendance" element={<DailyAttendance />} />
      <Route path="/messaging" element={<Messaging />} />
      <Route path="/promotion" element={<Promotion />} />
      <Route path="/result-entry" element={<ResultEntry />} />
      <Route path="/bulk-upload" element={<BulkUpload />} />
      <Route path="/subject-management" element={<SubjectManagement />} />
      <Route path="/timetable-builder" element={<TimetableBuilder />} />
      <Route path="/transcript-preview" element={<TranscriptPreview />} />
      <Route path="/calendar-view-attendance" element={<CalendarViewAttendance />} />
      <Route path="/attendance-report" element={<AttendanceReport />} />
      <Route path="/bulk-entry" element={<BulkEntry />} />
      <Route path="/in-app-messages" element={<InAppMessages />} />
      <Route path="/bulk-messaging" element={<BulkMessaging />} />
      <Route path="/scheduled-messages" element={<ScheduledMessages />} />
      <Route path="/bulk-processing" element={<BulkProcessing />} />
      <Route path="/rollback" element={<Rollback />} />
      <Route path="/financial-reports" element={<FinancialReports />} />
      <Route path="/invoice-generation" element={<InvoiceGeneration />} />
      <Route path="/fee-structure" element={<FeeStructure />} />

      <Route path="/studentdashboard" element={<StudentDashboard />} />
      <Route path="/student-timetable" element={<StudentTimetable />} />
      <Route path="/student-grades" element={<StudentGrades />} />
      <Route path="/student-assignments" element={<StudentAssignment />} />
      <Route path="/student-attendance" element={<AttendanceRecord />} />
      <Route path="/student-payment" element={<PaymentStatus />} />
      {/* <Route path="/cbt-management" element={<CbtManagement />} />
      <Route path="/question-bank" element={<QuestionBank />} /> */}
      
      <Route path="/teacherdashboard" element={<TeacherDashboard />} /> 
      <Route path="/teacher-class" element={<TeacherClass />} />
      <Route path="teacher-assignment" element={<TeacherAssignment />} />
      <Route path="/teacher-performance" element={<TeacherPerformance />} />
      <Route path="/teacher-attendance" element={<TeacherAttendance />} />
      <Route path="/teacher-submission" element={<TeacherSubmission />} />

      <Route path="/parentdashboard" element={<ParentDashboard />} />
      <Route path="/award-performance" element={<AwardPerformance />} />
      <Route path="/attendance-monitoring" element={<ParentAttendance />} />
      <Route path="/parent-fee" element={<ParentFee />} />
      <Route path="/parent-message" element={<ParentMessage />} />
      <Route path="/parent-progress" element={<ParentProgress />} />

      <Route path="/cashierdashboard" element={<CashierDashboard />} />
      <Route path="/cashier-reports" element={<CashierReports />} />
      <Route path="/cashier-fee-collection" element={<CashierFeeCollection />} />
      <Route path="/cashier-fee-structure" element={<CashierFeeStructure />} />
      <Route path="/cashier-payment-history" element={<CashierPaymentHistory />} />
      <Route path="/cashier-invoices" element={<CashierInvoices />} />
      
    </Routes>
  )
}
