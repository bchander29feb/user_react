import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/auth-context";
const Dashboard = () => {
  const { user, logOut } = useContext(AuthContext);

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <button onClick={logOut}> LogOut </button>
          <Link
            to="/dashboard/profile"
            className="text-blue-600 font-medium hover:underline"
          >
            Profile
          </Link>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8">
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            Welcome, {user?.name || "User"} 👋
          </h2>

          <p className="text-gray-500 mt-2">Welcome to your dashboard.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="bg-white rounded-xl border p-6">
            <p className="text-sm text-gray-500">Total Projects</p>
            <h3 className="text-3xl font-bold mt-2">24</h3>
          </div>

          <div className="bg-white rounded-xl border p-6">
            <p className="text-sm text-gray-500">Completed</p>
            <h3 className="text-3xl font-bold text-green-600 mt-2">18</h3>
          </div>

          <div className="bg-white rounded-xl border p-6">
            <p className="text-sm text-gray-500">Pending</p>
            <h3 className="text-3xl font-bold text-orange-500 mt-2">6</h3>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-lg font-semibold">Account Information</h3>

          <div className="mt-5 space-y-3">
            <p>
              <strong>Name:</strong> {user?.name}
            </p>

            <p>
              <strong>Email:</strong> {user?.email}
            </p>

            <p>
              <strong>Status:</strong>{" "}
              <span className="text-green-600">Active</span>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
