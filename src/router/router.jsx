import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/Home";
import Error404 from "../components/Error404";

export const router = createBrowserRouter([
    {
        path: '/',
        element: <Home />,
        errorElement: <Error404 />
    }
]);