import { useState } from "react";
import Input from "../components/ui/Input";
import { Outlet } from "react-router-dom";

const Contact = () => {
  const [error, setError] = useState({});

  const [formData, setFormData] = useState({
    firstName: "",
    email: "",
    password: "",
    phone: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // User type kare to us field ka error remove ho jaye
    setError((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const checkValidation = () => {
    let newError = {};
    let isValid = true;

    if (!formData.firstName.trim()) {
      newError.firstName = "Enter Your First Name";
      isValid = false;
    }

    if (!formData.email.trim()) {
      newError.email = "Enter Your Email Address";
      isValid = false;
    } else if (
      !formData.email.includes("@") ||
      !formData.email.includes(".com")
    ) {
      newError.email = "Enter a correct email";
      isValid = false;
    }

    if (!formData.password) {
      newError.password = "Enter Your Password";
      isValid = false;
    } else if (formData.password.length < 3) {
      newError.password = "Password should be at least 3 characters";
      isValid = false;
    }

    if (!formData.phone) {
      newError.phone = "Enter Your Phone Number";
      isValid = false;
    } else if (formData.phone.length !== 10) {
      newError.phone = "Phone should be 10 digits";
      isValid = false;
    }

    setError(newError);

    return isValid;
  };

  const handleSubmitForm = async (e) => {
    e.preventDefault();
    if (checkValidation()) {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        });
        const resData = await res.json();
        console.log(resData);
      } catch (error) {
        console.log(error);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-6">
        <h1 className="text-2xl font-bold text-gray-800 text-center mb-6">
          User Form Data
        </h1>

        <form onSubmit={handleSubmitForm} className="space-y-5">
          {/* First Name */}
          <div>
            <label
              htmlFor="firstName"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              First Name
            </label>

            <Input
              id="firstName"
              name="firstName"
              type="text"
              value={formData.firstName}
              onChange={handleChange}
              placeholder="Enter your first name"
              className={`w-full px-4 py-2 rounded-lg border 
                focus:outline-none focus:ring-2
                ${
                  error.firstName
                    ? "border-red-500 focus:ring-red-500"
                    : "border-gray-300 focus:ring-blue-500 focus:border-blue-500"
                }`}
            />

            {error.firstName && (
              <p className="mt-1 text-sm text-red-600">{error.firstName}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Email
            </label>

            <Input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className={`w-full px-4 py-2 rounded-lg border 
                focus:outline-none focus:ring-2
                ${
                  error.email
                    ? "border-red-500 focus:ring-red-500"
                    : "border-gray-300 focus:ring-blue-500 focus:border-blue-500"
                }`}
            />

            {error.email && (
              <p className="mt-1 text-sm text-red-600">{error.email}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Password
            </label>

            <Input
              id="password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              className={`w-full px-4 py-2 rounded-lg border 
                focus:outline-none focus:ring-2
                ${
                  error.password
                    ? "border-red-500 focus:ring-red-500"
                    : "border-gray-300 focus:ring-blue-500 focus:border-blue-500"
                }`}
            />

            {error.password && (
              <p className="mt-1 text-sm text-red-600">{error.password}</p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label
              htmlFor="phone"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Phone
            </label>

            <Input
              id="phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter your phone number"
              className={`w-full px-4 py-2 rounded-lg border 
                focus:outline-none focus:ring-2
                ${
                  error.phone
                    ? "border-red-500 focus:ring-red-500"
                    : "border-gray-300 focus:ring-blue-500 focus:border-blue-500"
                }`}
            />

            {error.phone && (
              <p className="mt-1 text-sm text-red-600">{error.phone}</p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-semibold 
                       py-2.5 rounded-lg hover:bg-blue-700 
                       focus:outline-none focus:ring-2 focus:ring-blue-500 
                       transition duration-200"
          >
            Submit
          </button>
        </form>
        <Outlet />
      </div>
    </div>
  );
};

export default Contact;
