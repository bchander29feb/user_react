import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
const Dashboard = () => {
  const { user } = useContext(AuthContext);
  return (
    <>
      <h1 style={{ textAlign: "center", fontSize: "20px" }}>
        Hello {user.name}
      </h1>
      <h2 style={{ textAlign: "center", fontSize: "20px" }}>
        Welcome To Dashboard
      </h2>
    </>
  );
};

export default Dashboard;
