import { Navigate, Outlet } from "react-router";
import useAuthContext from "../hooks/use-auth-context";

export default function PrivateRoute() {
  const { isAuthenticated } = useAuthContext();

  return isAuthenticated
    ? <Outlet />
    : <Navigate to="/login" replace />;
}