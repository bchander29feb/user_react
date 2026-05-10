import { useState } from "react";

const Registration = () => {
  const baseUrl = "http://localhost:5000/api/auth";

  const [success, setSuccess] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmitForm = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(`${baseUrl}/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const resData = await res.json();

      if (!res.ok) {
        throw new Error(resData.message || "Something went wrong!");
      }

      // ✅ SAVE TOKEN HERE (IMPORTANT)
      if (resData.token) {
        localStorage.setItem("token", resData.token);
      }

      setSuccess(resData.message || "Registration successful");
      console.log(resData);
      setFormData({ name: "", email: "", password: "" });
    } catch (error) {
      console.log(error.message);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmitForm}>
        <div>
          <label>Full Name:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>Password:</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
          />
        </div>
        <div>
          <label>Role:</label>
          <select value={formData.role} name="role" onChange={handleChange}>
            <option value="user"> user </option>
            <option value="admin"> admin </option>
          </select>
        </div>

        <button type="submit">Submit</button>

        {success && <p>{success}</p>}
      </form>
    </>
  );
};

export default Registration;
