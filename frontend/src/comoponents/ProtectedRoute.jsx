import { Navigate, Outlet } from "react-router-dom";
import { useAuthContext } from "../hooks/useAuthContext";
import { isTokenValid } from "../utils/auth";
import toast from "react-hot-toast";
import { useSignout } from "../hooks/userSignOut";

const ProtectedRoute = ({ allowedRoles }) => {
  const { token, user } = useAuthContext();
  const { signOut } = useSignout();

  if (!token) return <Navigate to="/login" replace />;
  if (!isTokenValid()) {
    localStorage.removeItem("token");
    // localStorage.removeItem("user");
    toast.error("Session expired. Please log in again.");
    signOut();
    return <Navigate to="/login" replace />;
  }
  if (!allowedRoles.includes(user.role)) return <Navigate to="/" replace />;

  return <Outlet />;
};

export default ProtectedRoute;