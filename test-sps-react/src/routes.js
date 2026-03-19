import { createBrowserRouter, Navigate } from "react-router-dom";

import SignIn from "./pages/SignIn";
import Users from "./pages/Users";
import UserEdit from "./pages/UserEdit";
import UserCreate from "./pages/UserCreate";
import PrivateRoute from "./components/PrivateRoute";

const router = createBrowserRouter([
  {
    path: "/signin",
    element: <SignIn />,
  },
  {
    path: "/",
    element: (
      <PrivateRoute>
        <Navigate to="/users" replace />
      </PrivateRoute>
    ),
  },
  {
    path: "/users",
    element: (
      <PrivateRoute>
        <Users />
      </PrivateRoute>
    ),
  },
  {
    path: "/users/new",
    element: (
      <PrivateRoute>
        <UserCreate />
      </PrivateRoute>
    ),
  },
  {
    path: "/users/:userId",
    element: (
      <PrivateRoute>
        <UserEdit />
      </PrivateRoute>
    ),
  },
]);

export default router;
