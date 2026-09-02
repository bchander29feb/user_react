import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";

const Register = () => {
  const { register, authMesg } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      return { ...prev, [name]: value };
    });
  };

  const handleSubmitForm = async (e) => {
    e.preventDefault();
    await register(formData);
  };

  return (
    <>
      <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
        <form
          onSubmit={handleSubmitForm}
          className="w-full max-w-md space-y-5 rounded-xl bg-white p-8 shadow-lg"
        >
          <h1 className="mb-6 text-center text-2xl font-bold text-gray-800">
            Register
          </h1>

          <div>
            <label
              htmlFor="fname"
              className="mb-1 block text-sm font-medium text-gray-700"
            >
              Full Name :
            </label>

            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              id="fname"
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-1 block text-sm font-medium text-gray-700"
            >
              Email :
            </label>

            <input
              name="email"
              value={formData.email}
              onChange={handleChange}
              id="email"
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-1 block text-sm font-medium text-gray-700"
            >
              Password :
            </label>

            <input
              name="password"
              value={formData.password}
              onChange={handleChange}
              id="password"
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-blue-600 py-2.5 font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            Submit
          </button>
        </form>
      </div>
      {authMesg?.message && <p> {authMesg.message} </p>}
    </>
  );
};

export default Register;
