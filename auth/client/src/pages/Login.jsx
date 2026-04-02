import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const { login } = useContext(AuthContext);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmitForm = async (e) => {
    e.preventDefault();
    try {
      await login(formData);
      navigate("/dashboard"); // ✅ fixed path
    } catch (err) {
      alert(err.response?.data?.message || "Login failed"); // ✅ added error handling
    }
  };

  return (
    <>
      <div className="container ">
        <form onSubmit={handleSubmitForm}>
          <h2> Login </h2>

          <div>
            <label htmlFor="email">Email:</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>
          <div>
            <label htmlFor="password">Password:</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
            />
          </div>
          <button type="submit"> Submit </button>
        </form>
      </div>
    </>
  );
};

export default Login;
