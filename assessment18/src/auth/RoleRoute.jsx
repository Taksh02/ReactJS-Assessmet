import { Navigate } from "react-router-dom";

export default function RoleRoute({ children, allowedRole }) {
  const user = JSON.parse(localStorage.getItem("user"));

  // If not logged in
  if (!user) {
    return <Navigate to="/" />;
  }

  // If role doesn't match
  if (allowedRole && user.role !== allowedRole) {
    return <Navigate to="/forbidden" />;
  }

  return children;
}