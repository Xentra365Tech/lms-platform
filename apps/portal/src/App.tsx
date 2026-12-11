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
import TeacherDashboard from "./pages/teacher/TeacherDashboard.tsx";
import TakeClassAttendance from "./pages/teacher/TakeClassAttendance.tsx";
import PostAssignment from "./pages/teacher/PostAssignment.tsx";
import EnterExamMarks from "./pages/teacher/EnterExamMarks.tsx";
import DailyAttendanceTracker from "./pages/teacher/DailyAttendanceTracker.tsx";
import CurriculumPlanning from "./pages/teacher/CurriculumPlanner.tsx";
import CreateLessonNote from "./pages/teacher/CreateLessonNote.tsx";
import TimetableAllocation from "./pages/teacher/TimetableAllocation.tsx";
import GradebookCA from "./pages/teacher/Gradebook.tsx";
import PsychomotorAssessment from "./pages/teacher/PsychomotorAssessment.tsx";
import AssignmentsPortal from "./pages/teacher/AssignmentsPortal.tsx";
import StudentBehaviourLog from "./pages/teacher/StudentBehaviourLog.tsx";
import IssueCommendation from "./pages/teacher/IssueCommendation.tsx";
import TeacherManagement from "./pages/admin/TeacherManagement.tsx";
import ClassAllocation from "./pages/admin/ClassAllocation.tsx";
import AddTeacher from "./pages/admin/AddTeacher.tsx";

export default function App() {
  return (
    <StudentProvider>
      <Routes>
        <Route element={<LayoutNoSidebar />}>
          <Route index element={<DevPortals />} />
          <Route path="enroll" element={<Enroll />} />
          <Route path="add-staff" element={<AddStaff />} />
          <Route path="create-timetable" element={<CreateTimetable />} />
          <Route path="add-teacher" element={<AddTeacher />} />
          <Route path="teacher/attendance/take" element={<TakeClassAttendance />} />
          <Route path="teacher/assignments/create" element={<PostAssignment />} />
          <Route path="teacher/gradebook/entry" element={<EnterExamMarks />} />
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
          <Route path="teacher" element={<TeacherDashboard />} />
          <Route path="teacher/curriculum" element={<CurriculumPlanning />} />
          <Route path="teacher/create-lesson-note" element={<CreateLessonNote />} />
          <Route path="teacher/timetable-allocation" element={<TimetableAllocation />} />
          <Route path="teacher/gradebook" element={<GradebookCA />} />
          <Route path="teacher/assignments" element={<AssignmentsPortal />} />
          <Route path="teacher/roster" element={<StudentBehaviourLog />} />
          <Route path="teacher/issue-commendation" element={<IssueCommendation />} />
          <Route path="teacher/psychomotor" element={<PsychomotorAssessment />} />
          <Route path="teacher/attendance" element={<DailyAttendanceTracker />} />
          <Route path="admin" element={<Dashboard />} />
          <Route path="teacher-management" element={<TeacherManagement />} />
          <Route path="class-allocation" element={<ClassAllocation />} />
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
          <Route path="teacher/:slug" element={<Placeholder />} />
          <Route path=":slug" element={<Placeholder />} />
        </Route>
      </Routes>
    </StudentProvider>
  );
}