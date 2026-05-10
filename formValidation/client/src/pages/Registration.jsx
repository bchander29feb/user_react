import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";

const Registration = () => {
  const { register, registerError, registerSuccess } = useContext(AuthContext);

  const [formErrors, setFormErrors] = useState({});
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  // ✅ Validation
  const handleValidation = () => {
    let newErrors = {};
    let isValid = true;

    if (!formData.name) {
      newErrors.name = "Please add name";
      isValid = false;
    }

    if (!formData.email) {
      newErrors.email = "Please enter your email";
      isValid = false;
    } else if (!formData.email.includes("@") || !formData.email.includes(".")) {
      newErrors.email = "Enter a valid email";
      isValid = false;
    }

    if (!formData.password) {
      newErrors.password = "Enter your password";
      isValid = false;
    } else if (formData.password.length < 3) {
      newErrors.password = "Password must be at least 3 characters";
      isValid = false;
    }

    setFormErrors(newErrors);
    return isValid;
  };

  // ✅ Handle input change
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
      const res = await register(formData);

      if (res) {
        // optional: form reset
        setFormData({
          name: "",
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
        {registerError && <p style={{ color: "red" }}>{registerError}</p>}
        {registerSuccess && <p style={{ color: "green" }}>{registerSuccess}</p>}

        <div>
          <label>First Name</label>
          <input
            value={formData.name}
            name="name"
            type="text"
            onChange={handleChange}
          />
          {formErrors.name && <p>{formErrors.name}</p>}
        </div>

        <div>
          <label>Email</label>
          <input
            value={formData.email}
            name="email"
            type="email"
            onChange={handleChange}
          />
          {formErrors.email && <p>{formErrors.email}</p>}
        </div>

        <div>
          <label>Password</label>
          <input
            value={formData.password}
            name="password"
            type="password"
            onChange={handleChange}
          />
          {formErrors.password && <p>{formErrors.password}</p>}
        </div>

        <button type="submit">Submit</button>
      </form>
    </>
  );
};

export default Registration;
