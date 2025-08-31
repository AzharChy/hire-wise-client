import { createBrowserRouter } from "react-router";
import HomeLayout from "./Components/Home/HomeLayout";
import HomePage from "./Components/Home/HomePage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayout />,
    children:[
      {
        index: true,
        Component: HomePage
      }
    ]
  },
]);
