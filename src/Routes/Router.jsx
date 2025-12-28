import { createBrowserRouter } from "react-router";
import HomeLayOut from "../Layouts/HomeLayOut";
import DetailsLayout from "../Components/DetailsLayout/DetailsLayout";
import Login from "../Components/Pages/Login";
import Registar from "../Components/Pages/Registar";
import AuthLayOut from "../Layouts/AuthLayOut";
import PrivateRoute from "../Provider/PrivateRoute";
import Loader from "../Components/Pages/Loader";

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayOut></HomeLayOut>,
    loader: () => fetch("/placeData.json"),
    hydrateFallbackElement: <Loader></Loader>,
    children: [
      { path: "destination", element: <div>This is destination</div> },
    ],
  },
  {
    path: "detail/:id",
    element: (
      <PrivateRoute>
        <DetailsLayout></DetailsLayout>
      </PrivateRoute>
    ),
    loader: () => fetch("/placeData.json"),
    hydrateFallbackElement: <Loader></Loader>
  },
  {
    path: "auth",
    element: <AuthLayOut></AuthLayOut>,
    children: [
      { path: "login", element: <Login></Login> },
      { path: "registar", element: <Registar></Registar> },
    ],
  },
  {
    path: "news",
    element: <div>Hello news</div>,
  },
  {
    path: "blog",
    element: <div>Hello blog</div>,
  },
  {
    path: "/*",
    element: <div>Error</div>,
  },
]);

export default router;
