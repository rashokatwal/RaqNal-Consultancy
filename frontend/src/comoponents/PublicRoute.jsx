import { Navigate, Outlet } from "react-router-dom";
import { useAuthContext } from "../hooks/useAuthContext";

const PublicRoute = () => {
  const { token, user } = useAuthContext();

  if (token) {
    return user.role === "admin" ? <Navigate to="/admin/dashboard" /> : <Navigate to="/agent/dashboard" />;
  }

  return <Outlet />;
};

export default PublicRoute;
