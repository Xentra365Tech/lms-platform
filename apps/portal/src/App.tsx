import { Routes, Route } from "react-router-dom";
import { StudentProvider } from "./context/StudentContext.tsx";
import Layout from "./components/Layout.tsx";
import LayoutNoSidebar from "./components/LayoutNoSidebar.tsx";
import DevPortals from "./pages/DevPortals.tsx";
import StudentDashboard from "./pages/student/StudentDashboard.tsx";
import StudentSubjectRegistration from "./pages/student/StudentSubjectRegistration.tsx";
import StudentTimetable from "./pages/student/StudentTimetable.tsx";
import StudentSubjectsOutline from "./pages/student/StudentSubjectsOutline.tsx";
import StudentModules from "./pages/student/StudentModules.tsx";
import StudentVideos from "./pages/student/StudentVideos.tsx";
import StudentAssessments from "./pages/student/StudentAssessments.tsx";
import StudentGrades from "./pages/student/StudentGrades.tsx";
import Dashboard from "./pages/admin/Dashboard.tsx";
import Students from "./pages/admin/Students.tsx";
import StudentProfile from "./pages/admin/StudentProfile.tsx";
import Enroll from "./pages/admin/Enroll.tsx";
import Enrollment from "./pages/admin/Enrollment.tsx";
import Staff from "./pages/admin/Staff.tsx";
import AddStaff from "./pages/admin/AddStaff.tsx";
import RoleAccess from "./pages/admin/RoleAccess.tsx";
import FeeOverview from "./pages/admin/FeeOverview.tsx";
import FeeStructure from "./pages/admin/FeeStructure.tsx";
import InvoiceDefaulters from "./pages/admin/InvoiceDefaulters.tsx";
import TransactionHistory from "./pages/admin/TransactionHistory.tsx";
import TimetableManager from "./pages/admin/TimetableManager.tsx";
import ExamReportCard from "./pages/admin/ExamReportCard.tsx";
import BroadcastAnnouncements from "./pages/admin/BroadcastAnnouncements.tsx";
import DocumentBuilder from "./pages/admin/DocumentBuilder.tsx";
import CreateTimetable from "./pages/admin/CreateTimetable.tsx";
import Placeholder from "./pages/admin/Placeholder.tsx";

export default function App() {
  return (
    <StudentProvider>
      <Routes>
        <Route element={<LayoutNoSidebar />}>
          <Route index element={<DevPortals />} />
          <Route path="enroll" element={<Enroll />} />
          <Route path="add-staff" element={<AddStaff />} />
          <Route path="create-timetable" element={<CreateTimetable />} />
        </Route>
        <Route element={<Layout />}>
          <Route path="student" element={<StudentDashboard />} />
          <Route path="student/registration" element={<StudentSubjectRegistration />} />
          <Route path="student/timetable" element={<StudentTimetable />} />
          <Route path="student/outline" element={<StudentSubjectsOutline />} />
          <Route path="student/modules" element={<StudentModules />} />
          <Route path="student/videos" element={<StudentVideos />} />
          <Route path="student/assessments" element={<StudentAssessments />} />
          <Route path="student/grades" element={<StudentGrades />} />
          <Route path="admin" element={<Dashboard />} />
          <Route path="students" element={<Students />} />
          <Route path="students/:id" element={<StudentProfile />} />
          <Route path="enrollment" element={<Enrollment />} />
          <Route path="staff" element={<Staff />} />
          <Route path="role-access" element={<RoleAccess />} />
          <Route path="access-control" element={<RoleAccess />} />
          <Route path="fee-management" element={<FeeOverview />} />
          <Route path="fee-overview" element={<FeeOverview />} />
          <Route path="fee-structure" element={<FeeStructure />} />
          <Route path="invoices" element={<InvoiceDefaulters />} />
          <Route path="transactions" element={<TransactionHistory />} />
          <Route path="timetable" element={<TimetableManager />} />
          <Route path="report-cards" element={<ExamReportCard />} />
          <Route path="broadcast" element={<BroadcastAnnouncements />} />
          <Route path="documents" element={<DocumentBuilder />} />
          <Route path=":slug" element={<Placeholder />} />
        </Route>
      </Routes>
    </StudentProvider>
  );
}