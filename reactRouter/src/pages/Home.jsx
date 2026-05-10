import { Link } from "react-router-dom";

export const Home = () => {
  return (
    <>
      <h1 style={{ color: "darkblue", textAlign: "center", marginTop: "20px" }}>
        Welcome to Dashboard
      </h1>
      <Link to="listing"> View List </Link>
    </>
  );
};
