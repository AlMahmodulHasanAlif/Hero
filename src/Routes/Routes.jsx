import { createBrowserRouter } from "react-router";
import App from "../App";
import Home from "../Pages/Home";
import Products from "../Pages/Apps";
import MainLayout from "../Layouts/MainLayout";
import ErrorPage from "../Pages/ErrorPage";
import Installed from "../Pages/Installed";
import Apps from "../Pages/Apps";
import AppDetails from "../Pages/AppDetails";
import Spinner from "../Components/Spinner";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    hydrateFallbackElement: <Spinner />,
    children: [
      {
        index: true,
        element: <Home />,
        loader: () => fetch("/appData.json"),
      },
      {
        path: "/apps",
        element: <Apps />,
      },
      {
        path: "/installed",
        element: <Installed />,
      },
      {
        path: "/appDetails/:id",
        element: <AppDetails />,
      },
    ],
    errorElement: <ErrorPage />,
  },
]);
