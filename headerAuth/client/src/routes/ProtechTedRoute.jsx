import { Navigate, Outlet } from "react-router-dom";
import { AuthContext } from "../context/auth-context";
import { useContext } from "react";
const ProtectedRoute = () => {
  const { user, loading } = useContext(AuthContext);
  const token = localStorage.getItem("token");

  if (loading) return <div> Loading... </div>;

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
