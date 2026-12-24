import { Navigate, Route, Routes } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import MainLayout from "../components/layout/MainLayout";
import DashboardLayout from "../components/layout/DashboardLayout";
import Home from "../pages/public/Home";
import Jobs from "../pages/public/Jobs";
import JobDetails from "../pages/public/JobDetails";
import Companies from "../pages/public/Companies";
import CompanyDetails from "../pages/public/CompanyDetails";
import About from "../pages/public/About";
import NotFound from "../pages/public/NotFound";
import RecruiterDashboard from "../pages/recruiter/RecruiterDashboard";
import PostJob from "../pages/recruiter/PostJob";
import ManageJobs from "../pages/recruiter/ManageJobs";
import Applicants from "../pages/recruiter/Applicants";
import ApplicantDetails from "../pages/recruiter/ApplicantDetails";
import CompanyProfile from "../pages/recruiter/CompanyProfile";
import ProtectedRoute from "./ProtectedRoute";
import RoleRoute from "./RoleRoute";

export default function AppRoutes() {
  const auth = useContext(AuthContext);
  if (auth?.loading) return <main aria-busy="true">Loading…</main>;
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/jobs/:id" element={<JobDetails />} />
        <Route path="/companies" element={<Companies />} />
        <Route path="/companies/:id" element={<CompanyDetails />} />
        <Route path="/about" element={<About />} />
      </Route>
      <Route path="/login" element={<UnavailablePage title="Login" />} />
      <Route path="/register" element={<UnavailablePage title="Register" />} />
      <Route
        path="/forgot-password"
        element={<UnavailablePage title="Forgot password" />}
      />
      <Route
        path="/reset-password/:token"
        element={<UnavailablePage title="Reset password" />}
      />
      <Route path="/jobs/*" element={<UnavailablePage title="Jobs" />} />
      <Route
        path="/companies/*"
        element={<UnavailablePage title="Companies" />}
      />
      <Route
        path="/candidate/*"
        element={<UnavailablePage title="Candidate dashboard" />}
      />
      <Route path="/recruiter" element={<ProtectedRoute><RoleRoute allowedRoles={["recruiter"]}><DashboardLayout /></RoleRoute></ProtectedRoute>}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<RecruiterDashboard />} />
        <Route path="post-job" element={<PostJob />} />
        <Route path="jobs" element={<ManageJobs />} />
        <Route path="applicants" element={<Applicants />} />
        <Route path="applicants/:id" element={<ApplicantDetails />} />
        <Route path="company" element={<CompanyProfile />} />
      </Route>
      <Route
        path="/admin/*"
        element={<UnavailablePage title="Admin dashboard" />}
      />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

function UnavailablePage({ title }) {
  return (
    <main>
      <h1>{title}</h1>
      <p>This page is not implemented yet.</p>
    </main>
  );
}
