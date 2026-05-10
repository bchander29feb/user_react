import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Register from "../pages/Register";
import Login from "../pages/Login";
import Mainlayout from "../layout/Mainlayout";
import Dashbarod from "../pages/Dashboard";
import ProtectedRoute from "../components/ProtectedRoute";

const AppRoutes = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Mainlayout />,
      children: [
        {
          index: true,
          path: "/",
          element: <Register />,
        },
        {
          path: "/login",
          element: <Login />,
        },

        {
          path: "/dashboard",
          element: (
            <ProtectedRoute>
              <Dashbarod />
            </ProtectedRoute>
          ),
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default AppRoutes;
