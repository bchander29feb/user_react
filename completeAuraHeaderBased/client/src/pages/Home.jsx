import { useState } from "react";
import Register from "../components/Register";
import Login from "../components/Login";

const Home = () => {
  const [activeTab, setActiveTab] = useState("register");

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-10">
      <div className="mx-auto max-w-md">
        {/* Tabs */}
        <div className="mb-6 flex rounded-xl bg-white p-1.5 shadow-md">
          <button
            onClick={() => setActiveTab("register")}
            className={`flex-1 rounded-lg px-5 py-2.5 text-sm font-semibold transition ${
              activeTab === "register"
                ? "bg-blue-600 text-white shadow"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            Register
          </button>

          <button
            onClick={() => setActiveTab("login")}
            className={`flex-1 rounded-lg px-5 py-2.5 text-sm font-semibold transition ${
              activeTab === "login"
                ? "bg-blue-600 text-white shadow"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            Login
          </button>
        </div>

        {/* Content */}
        <div>
          {activeTab === "register" && <Register />}
          {activeTab === "login" && <Login />}
        </div>
      </div>
    </div>
  );
};

export default Home;
