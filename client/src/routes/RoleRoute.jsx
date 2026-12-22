import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const homeForRole = {
  candidate: "/candidate",
  recruiter: "/recruiter",
  admin: "/admin",
};

export default function RoleRoute({ allowedRoles = [], children }) {
  const auth = useContext(AuthContext);
  if (auth?.loading) return <main aria-busy="true">Loading…</main>;
  if (!auth?.isAuthenticated || !auth.user)
    return <Navigate to="/login" replace />;

  const role = auth.user.role;
  if (!role || !allowedRoles.includes(role)) {
    return <Navigate to={homeForRole[role] || "/"} replace />;
  }
  return children;
}
