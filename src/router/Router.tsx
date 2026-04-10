import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/Home";
import Draw from "../pages/Draw";

// Using a standard browser router for the application
export const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/draw",
    element: <Draw />,
  },
]);
