import { AuthContext } from "../context/AuthContext";
import { Navigate } from "react-router-dom";
import { ReactNode, useContext } from "react";

interface UserChildProp {
  children: ReactNode;
}

const ProtectedRoute = ({ children }: UserChildProp) => {
  const { user } = useContext(AuthContext);

  return user ? children : <Navigate to="/login" />;
};

export default ProtectedRoute;
