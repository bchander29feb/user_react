import { AuthContext } from "../context/AuthContext";
import { useContext } from "react";
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  if (loading) return <div> Data is Loading .. </div>;
  return user ? children : <Navigate to="/login" />;
};

export default ProtectedRoute;
