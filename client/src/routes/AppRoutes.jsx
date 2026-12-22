import { Navigate, Route, Routes } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function AppRoutes() {
  const auth = useContext(AuthContext);
  if (auth?.loading) return <main aria-busy="true">Loading…</main>;
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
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
      <Route
        path="/recruiter/*"
        element={<UnavailablePage title="Recruiter dashboard" />}
      />
      <Route
        path="/admin/*"
        element={<UnavailablePage title="Admin dashboard" />}
      />
      <Route path="*" element={<UnavailablePage title="Page not found" />} />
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
