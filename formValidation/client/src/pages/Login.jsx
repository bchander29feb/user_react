import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";

const Login = () => {
  const { login, loginError, loginSuccess } = useContext(AuthContext);

  const [formErrors, setFormErrors] = useState({});
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  // ✅ Validation
  const handleValidation = () => {
    let errors = {};
    let isValid = true;

    if (!formData.email) {
      errors.email = "Please enter your email";
      isValid = false;
    } else if (!formData.email.includes("@") || !formData.email.includes(".")) {
      errors.email = "Enter a valid email";
      isValid = false;
    }

    if (!formData.password) {
      errors.password = "Enter your password";
      isValid = false;
    }

    setFormErrors(errors);
    return isValid;
  };

  // ✅ Input change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ✅ Submit
  const handleSubmitForm = async (e) => {
    e.preventDefault();

    if (handleValidation()) {
      const res = await login(formData);

      if (res) {
        // optional: reset form
        setFormData({
          email: "",
          password: "",
        });
      }
    }
  };

  return (
    <>
      <form onSubmit={handleSubmitForm}>
        {/* API messages */}
        {loginError && <p style={{ color: "red" }}>{loginError}</p>}
        {loginSuccess && <p style={{ color: "green" }}>{loginSuccess}</p>}

        <div>
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
          {formErrors.email && <p>{formErrors.email}</p>}
        </div>

        <div>
          <label>Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
          />
          {formErrors.password && <p>{formErrors.password}</p>}
        </div>

        <button type="submit">Login</button>
      </form>
    </>
  );
};

export default Login;
