import { useContext } from "react";
import { Outlet, Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const ProtectedRoute = () => {
  const { user, loading } = useContext(AuthContext);
  if (loading) return <div> Loading ... </div>;
  return user ? <Outlet /> : <Navigate to="/" />;
};

export default ProtectedRoute;
