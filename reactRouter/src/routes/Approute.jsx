import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Home } from "../pages/Home";
import { About } from "../pages/About";
import { Contact } from "../pages/Contact";
import { Applayout } from "../layout/Applayout";
import { ErrroPage } from "../pages/ErrroPage";
import Blog from "../pages/Blog";
import Listing from "../pages/Listing";

export const Approute = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Applayout />,
      errorElement: <ErrroPage />,

      children: [
        {
          path: "/",
          element: <Home />,
        },
        {
          path: "/about",
          element: <About />,
        },
        {
          path: "/contact",
          element: <Contact />,
        },
        {
          path: "/listing",
          element: <Listing />,
        },
        {
          path: "/blog",
          element: <Blog />,
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default Approute;
