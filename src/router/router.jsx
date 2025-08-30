import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/Home";
import Error404 from "../components/Error404";
import Contact from "../pages/Contact";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
    errorElement: <Error404 />,
  },
  {
    path: "/contact",
    element: <Contact />,
    errorElement: <Error404 />,
  },
]);
