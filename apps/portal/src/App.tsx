import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout.tsx";
import LayoutNoSidebar from "./components/LayoutNoSidebar.tsx";
import Dashboard from "./pages/Dashboard.tsx";
import Students from "./pages/Students.tsx";
import StudentProfile from "./pages/StudentProfile.tsx";
import Enroll from "./pages/Enroll.tsx";
import Enrollment from "./pages/Enrollment.tsx";
import Staff from "./pages/Staff.tsx";
import AddStaff from "./pages/AddStaff.tsx";
import RoleAccess from "./pages/RoleAccess.tsx";
import FeeOverview from "./pages/FeeOverview.tsx";
import FeeStructure from "./pages/FeeStructure.tsx";
import InvoiceDefaulters from "./pages/InvoiceDefaulters.tsx";
import TransactionHistory from "./pages/TransactionHistory.tsx";
import TimetableManager from "./pages/TimetableManager.tsx";
import ExamReportCard from "./pages/ExamReportCard.tsx";
import BroadcastAnnouncements from "./pages/BroadcastAnnouncements.tsx";
import DocumentBuilder from "./pages/DocumentBuilder.tsx";
import CreateTimetable from "./pages/CreateTimetable.tsx";
import Placeholder from "./pages/Placeholder.tsx";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Dashboard />} />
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
      <Route element={<LayoutNoSidebar />}>
        <Route path="enroll" element={<Enroll />} />
        <Route path="add-staff" element={<AddStaff />} />
        <Route path="create-timetable" element={<CreateTimetable />} />
      </Route>
    </Routes>
  );
}