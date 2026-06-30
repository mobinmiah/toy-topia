import { createBrowserRouter } from "react-router";
import Home from "../pages/Home/Home";
import AuthLayout from "../layouts/AuthLayout/AuthLayout";
import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";
import Root from "../layouts/Root/Root";
import MyProfile from "../pages/MyProfile/MyProfile";
import Error from "../components/Error/Error";
import PrivateRoute from "../providers/PrivateRoute";
import Loading from "../components/Loading/Loading";
import ToyDetails from "../pages/ToyDetails/ToyDetails";
import ResetPassword from "../pages/ResetPassword/ResetPassword";
import About from "../components/About/About";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        index: true,
        loader: () => fetch("/toys.json"),
        path: "/",
        element: <Home></Home>,
        hydrateFallbackElement: <Loading></Loading>,
      },
    ],
  },
  {
    path: "/auth",
    element: <AuthLayout></AuthLayout>,
    children: [
      {
        path: "/auth/login",
        element: <Login></Login>,
      },
      {
        path: "/auth/register",
        element: <Register></Register>,
      },
    ],
  },
  {
    path: "/resetpassword",
    element: <ResetPassword></ResetPassword>,
    errorElement: <Error></Error>,
  },
 
  {
    path: "/profile",
    element: (
      <PrivateRoute>
        <MyProfile></MyProfile>
      </PrivateRoute>
    ),
    errorElement: <Error></Error>,
  },
  {
    path: "/toydetails/:id",
    element: (
      <PrivateRoute>
        <ToyDetails></ToyDetails>
      </PrivateRoute>
    ),
    loader: () => fetch("/toys.json"),
    hydrateFallbackElement: <Loading></Loading>,
    errorElement: <Error></Error>,
  },
  {
    path: "*",
    element: <Error></Error>,
  },
]);
export default router;
