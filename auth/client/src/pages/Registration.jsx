import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";

const Registration = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const { register } = useContext(AuthContext);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmitForm = async (e) => {
    e.preventDefault();
    await register(formData);
  };

  return (
    <>
      <div className="container ">
        <form onSubmit={handleSubmitForm}>
          <h2> Register New User </h2>
          <div>
            <label htmlFor="name">FirstName:</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
            />
          </div>
          <div>
            <label htmlFor="email">Email:</label>
            <input
              type="email"
              name="email"
              value={FormData.email}
              onChange={handleChange}
            />
          </div>
          <div>
            <label htmlFor="password">Password:</label>
            <input
              type="password"
              name="password"
              value={FormData.password}
              onChange={handleChange}
            />
          </div>
          <button type="submit"> Submit </button>
        </form>
      </div>
    </>
  );
};

export default Registration;
