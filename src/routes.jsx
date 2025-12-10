import App from "./App";
import Profile from "./Profile";
import ErrorPage from "./ErrorPage";
import Image from "./Fetch-img";

const routes = [
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorPage />,
  },
  {
    path: "image",
    element: <Image />,
  },
  {
    path: "profile/:name",
    element: <Profile />,
  },
];

export default routes;
