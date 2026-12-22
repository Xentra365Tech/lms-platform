import { Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext.tsx";
import { StudentProvider } from "./context/StudentContext.tsx";
import { SuperAdminProvider } from "./context/SuperAdminContext.tsx";
import Layout from "./components/Layout.tsx";
import LayoutNoSidebar from "./components/LayoutNoSidebar.tsx";
import PublicLayout from "./components/PublicLayout.tsx";
import DevPortals from "./pages/DevPortals.tsx";
import TuitionBillsPayment from "./pages/parent/TuitionBillsPayment.tsx";
import PaymentHistoryReceipt from "./pages/parent/PaymentHistoryReceipt.tsx";
import TerminalReportCards from "./pages/parent/TerminalReportCards.tsx";
import ParentSchoolCalendar from "./pages/parent/ParentSchoolCalendar.tsx";
import HomeworkProjectTracker from "./pages/parent/HomeworkProjectTracker.tsx";
import ParentDashboard from "./pages/parent/ParentDashboard.tsx";
import ParentAttendance from "./pages/parent/ParentAttendance.tsx";
import ParentSchoolUpdates from "./pages/parent/ParentSchoolUpdates.tsx";
import LandingPage from "./pages/LandingPage.tsx";
import HomePage from "./pages/HomePage.tsx";
import AboutPage from "./pages/AboutPage.tsx";
import AcademicsPage from "./pages/AcademicsPage.tsx";
import AdmissionsPage from "./pages/AdmissionsPage.tsx";
import StaffDirectoryPage from "./pages/StaffDirectoryPage.tsx";
import GalleryPage from "./pages/GalleryPage.tsx";
import NewsEventsPage from "./pages/NewsEventsPage.tsx";
import ContactPage from "./pages/ContactPage.tsx";
import PortalChooserPage from "./pages/PortalChooserPage.tsx";
import PortalLoginPage from "./pages/PortalLoginPage.tsx";
import StudentDashboard from "./pages/student/StudentDashboard.tsx";
import StudentSubjectRegistration from "./pages/student/StudentSubjectRegistration.tsx";
import StudentTimetable from "./pages/student/StudentTimetable.tsx";
import StudentSubjectsOutline from "./pages/student/StudentSubjectsOutline.tsx";
import StudentModules from "./pages/student/StudentModules.tsx";
import StudentVideos from "./pages/student/StudentVideos.tsx";
import StudentAssessments from "./pages/student/StudentAssessments.tsx";
import StudentGrades from "./pages/student/StudentGrades.tsx";
import SuperAdminDashboard from "./pages/super-admin/SuperAdminDashboard.tsx";
import SuperAdminSchools from "./pages/super-admin/SuperAdminSchools.tsx";
import SuperAdminOnboard from "./pages/super-admin/SuperAdminOnboard.tsx";
import SuperAdminPlans from "./pages/super-admin/SuperAdminPlans.tsx";
import SuperAdminRenewals from "./pages/super-admin/SuperAdminRenewals.tsx";
import SuperAdminFeatures from "./pages/super-admin/SuperAdminFeatures.tsx";
import SuperAdminBroadcasts from "./pages/super-admin/SuperAdminBroadcasts.tsx";
import SuperAdminAudit from "./pages/super-admin/SuperAdminAudit.tsx";
import Dashboard from "./pages/admin/Dashboard.tsx";
import Students from "./pages/admin/Students.tsx";
import StudentProfile from "./pages/admin/StudentProfile.tsx";
import Enroll from "./pages/admin/Enroll.tsx";
import Enrollment from "./pages/admin/Enrollment.tsx";
import TeacherManagement from "./pages/admin/TeacherManagement.tsx";
import ClassAllocation from "./pages/admin/ClassAllocation.tsx";
import AddTeacher from "./pages/admin/AddTeacher.tsx";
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

export default function App() {
  return (
    <>
      <SuperAdminProvider>
        <StudentProvider>
          <Routes>
          <Route element={<PublicLayout />}>
            <Route index element={<HomePage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="academics" element={<AcademicsPage />} />
            <Route path="admissions" element={<AdmissionsPage />} />
            <Route path="staff" element={<StaffDirectoryPage />} />
            <Route path="gallery" element={<GalleryPage />} />
            <Route path="news" element={<NewsEventsPage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="portals" element={<PortalChooserPage />} />
          </Route>
          <Route path="login/:role?" element={<PortalLoginPage />} />
          <Route element={<LayoutNoSidebar />}>
            <Route path="landing" element={<LandingPage />} />
            <Route path="dev-portals" element={<DevPortals />} />
            <Route path="enroll" element={<Enroll />} />
            <Route path="add-staff" element={<AddStaff />} />
            <Route path="create-timetable" element={<CreateTimetable />} />
          </Route>
          <Route element={<Layout />}>
            <Route path="super-admin" element={<SuperAdminDashboard />} />
            <Route path="super-admin/schools" element={<SuperAdminSchools />} />
            <Route path="super-admin/onboard" element={<SuperAdminOnboard />} />
            <Route path="super-admin/plans" element={<SuperAdminPlans />} />
            <Route path="super-admin/renewals" element={<SuperAdminRenewals />} />
            <Route path="super-admin/features" element={<SuperAdminFeatures />} />
            <Route path="super-admin/broadcasts" element={<SuperAdminBroadcasts />} />
            <Route path="super-admin/audit" element={<SuperAdminAudit />} />
            <Route path="teacher" element={<TeacherDashboard />} />
            <Route path="teacher/attendance" element={<DailyAttendanceTracker />} />
            <Route path="teacher/take-attendance" element={<TakeClassAttendance />} />
            <Route path="teacher/curriculum" element={<CurriculumPlanning />} />
            <Route path="teacher/lesson-note" element={<CreateLessonNote />} />
            <Route path="teacher/timetable-allocation" element={<TimetableAllocation />} />
            <Route path="teacher/gradebook" element={<GradebookCA />} />
            <Route path="teacher/exam-marks" element={<EnterExamMarks />} />
            <Route path="teacher/psychomotor" element={<PsychomotorAssessment />} />
            <Route path="teacher/roster" element={<StudentBehaviourLog />} />
            <Route path="teacher/commendation" element={<IssueCommendation />} />
            <Route path="teacher/assignments" element={<AssignmentsPortal />} />
            <Route path="teacher/post-assignment" element={<PostAssignment />} />
            <Route path="student" element={<StudentDashboard />} />
            <Route path="student/registration" element={<StudentSubjectRegistration />} />
            <Route path="student/timetable" element={<StudentTimetable />} />
            <Route path="student/outline" element={<StudentSubjectsOutline />} />
            <Route path="student/modules" element={<StudentModules />} />
            <Route path="student/videos" element={<StudentVideos />} />
            <Route path="student/assessments" element={<StudentAssessments />} />
            <Route path="student/grades" element={<StudentGrades />} />
            <Route path="parent" element={<ParentDashboard />} />
            <Route path="parent/tuition-bills" element={<TuitionBillsPayment />} />
            <Route path="parent/payment-history" element={<PaymentHistoryReceipt />} />
            <Route path="parent/report-cards" element={<TerminalReportCards />} />
            <Route path="parent/calendar" element={<ParentSchoolCalendar />} />
            <Route path="parent/homework" element={<HomeworkProjectTracker />} />
            <Route path="parent/attendance" element={<ParentAttendance />} />
            <Route path="parent/messages" element={<ParentSchoolUpdates />} />
            <Route path="parent/:slug" element={<Placeholder />} />
            <Route path="admin" element={<Dashboard />} />
            <Route path="students" element={<Students />} />
            <Route path="students/:id" element={<StudentProfile />} />
            <Route path="enrollment" element={<Enrollment />} />
            <Route path="teacher-management" element={<TeacherManagement />} />
            <Route path="class-allocation" element={<ClassAllocation />} />
            <Route path="add-teacher" element={<AddTeacher />} />
            <Route path="admin/staff" element={<Staff />} />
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
    </SuperAdminProvider>
    <AuthProvider>
      <SuperAdminProvider>
        <StudentProvider>
          <Routes>
            <Route element={<LayoutNoSidebar />}>
              <Route index element={<LandingPage />} />
              <Route path="landing" element={<LandingPage />} />
              <Route path="dev-portals" element={<DevPortals />} />
              <Route path="enroll" element={<Enroll />} />
              <Route path="add-staff" element={<AddStaff />} />
              <Route path="create-timetable" element={<CreateTimetable />} />
            </Route>
            <Route element={<Layout />}>
              <Route path="super-admin" element={<SuperAdminDashboard />} />
              <Route path="super-admin/schools" element={<SuperAdminSchools />} />
              <Route path="super-admin/onboard" element={<SuperAdminOnboard />} />
              <Route path="super-admin/plans" element={<SuperAdminPlans />} />
              <Route path="super-admin/renewals" element={<SuperAdminRenewals />} />
              <Route path="super-admin/features" element={<SuperAdminFeatures />} />
              <Route path="super-admin/broadcasts" element={<SuperAdminBroadcasts />} />
              <Route path="super-admin/audit" element={<SuperAdminAudit />} />
              <Route path="teacher" element={<TeacherDashboard />} />
              <Route path="teacher/attendance" element={<DailyAttendanceTracker />} />
              <Route path="teacher/take-attendance" element={<TakeClassAttendance />} />
              <Route path="teacher/curriculum" element={<CurriculumPlanning />} />
              <Route path="teacher/lesson-note" element={<CreateLessonNote />} />
              <Route path="teacher/timetable-allocation" element={<TimetableAllocation />} />
              <Route path="teacher/gradebook" element={<GradebookCA />} />
              <Route path="teacher/exam-marks" element={<EnterExamMarks />} />
              <Route path="teacher/psychomotor" element={<PsychomotorAssessment />} />
              <Route path="teacher/roster" element={<StudentBehaviourLog />} />
              <Route path="teacher/commendation" element={<IssueCommendation />} />
              <Route path="teacher/assignments" element={<AssignmentsPortal />} />
              <Route path="teacher/post-assignment" element={<PostAssignment />} />
              <Route path="student" element={<StudentDashboard />} />
              <Route path="student/registration" element={<StudentSubjectRegistration />} />
              <Route path="student/timetable" element={<StudentTimetable />} />
              <Route path="student/outline" element={<StudentSubjectsOutline />} />
              <Route path="student/modules" element={<StudentModules />} />
              <Route path="student/videos" element={<StudentVideos />} />
              <Route path="student/assessments" element={<StudentAssessments />} />
              <Route path="student/grades" element={<StudentGrades />} />
              <Route path="parent" element={<ParentDashboard />} />
              <Route path="parent/tuition-bills" element={<TuitionBillsPayment />} />
              <Route path="parent/payment-history" element={<PaymentHistoryReceipt />} />
              <Route path="parent/report-cards" element={<TerminalReportCards />} />
              <Route path="parent/calendar" element={<ParentSchoolCalendar />} />
              <Route path="parent/homework" element={<HomeworkProjectTracker />} />
              <Route path="parent/attendance" element={<ParentAttendance />} />
              <Route path="parent/messages" element={<ParentSchoolUpdates />} />
              <Route path="parent/:slug" element={<Placeholder />} />
              <Route path="admin" element={<Dashboard />} />
              <Route path="students" element={<Students />} />
              <Route path="students/:id" element={<StudentProfile />} />
              <Route path="enrollment" element={<Enrollment />} />
              <Route path="teacher-management" element={<TeacherManagement />} />
              <Route path="class-allocation" element={<ClassAllocation />} />
              <Route path="add-teacher" element={<AddTeacher />} />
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
      </SuperAdminProvider>
    </>
    </AuthProvider>
  );
}