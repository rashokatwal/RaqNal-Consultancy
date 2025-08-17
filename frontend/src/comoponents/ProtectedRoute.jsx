import { Navigate, Outlet } from "react-router-dom";
import { useAuthContext } from "../hooks/useAuthContext";
import { isTokenValid } from "../utils/auth";
import toast from "react-hot-toast";

const ProtectedRoute = ({ allowedRoles }) => {
  const { token, user } = useAuthContext();

  if (!token) return <Navigate to="/login" replace />;
  if (!isTokenValid()) {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    toast.error("Session expired. Please log in again.");
    return <Navigate to="/login" replace />;
  }
  if (!allowedRoles.includes(user.role)) return <Navigate to="/" replace />;

  return <Outlet />;
};

export default ProtectedRoute;