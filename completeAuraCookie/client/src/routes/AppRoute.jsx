import { lazy, Suspense } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import ProtectedRoute from "./ProtectedRoute";

import Home from "../pages/Home";
import Blog from "../pages/Blog";
import Accordion from "../pages/Accordion";
import CasCading from "../pages/CasCading";
import UseFetch from "../pages/UseFetch";
import Todo from "../pages/Todo";
import StepFrom from "../pages/StepFrom";

import Dashboard from "../pages/Dashboard";
import Profile from "../pages/Profile";
import DashboardLayout from "../layouts/DashboardLayout";
import Settings from "../pages/Settings";
import Security from "../pages/Security";
import Notifications from "../pages/Notifications";

// Lazy loaded pages
const About = lazy(() => import("../pages/About"));
const Contact = lazy(() => import("../pages/Contact"));
const Service = lazy(() => import("../pages/Service"));

// const Settings = lazy(() => import("../pages/Settings"));
// const Security = lazy(() => import("../pages/Security"));
// const Notifications = lazy(() => import("../pages/Notifications"));

const router = createBrowserRouter([
  // =========================
  // Public Routes
  // =========================
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "about",
        element: <About />,
      },
      {
        path: "contact",
        element: <Contact />,
      },
      {
        path: "contact/steps",
        element: <StepFrom />,
      },
      {
        path: "service",
        element: <Service />,
      },
      {
        path: "blog",
        element: <Blog />,
      },
      {
        path: "accordion",
        element: <Accordion />,
      },
      {
        path: "cascading",
        element: <CasCading />,
      },
      {
        path: "useFetch",
        element: <UseFetch />,
      },
      {
        path: "todo",
        element: <Todo />,
      },
    ],
  },

  // =========================
  // Protected Routes
  // =========================
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/dashboard",
        element: <DashboardLayout />,
        children: [
          {
            index: true,
            element: <Dashboard />,
          },
          {
            path: "profile",
            element: <Profile />,
          },
          {
            path: "settings",
            element: <Settings />,
          },
          {
            path: "security",
            element: <Security />,
          },
          {
            path: "notifications",
            element: <Notifications />,
          },
        ],
      },
    ],
  },
]);

const AppRoute = () => {
  return (
    <Suspense fallback={<div>Routes are Loading...</div>}>
      <RouterProvider router={router} />
    </Suspense>
  );
};

export default AppRoute;
