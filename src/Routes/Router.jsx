import { createBrowserRouter } from "react-router";
import HomeLayOut from "../Layouts/HomeLayOut";
import DetailsLayout from "../Components/DetailsLayout/DetailsLayout";

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayOut></HomeLayOut>,
    children: [
      { path: "destination", element: <div>This is destination</div> },
    ],
  },
  {
    path: "detail/:id",
    element: <DetailsLayout></DetailsLayout>,
    loader: ()=> fetch("/placeData.json"),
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
    element: <div>Error</div>
  }
]);

export default router;
