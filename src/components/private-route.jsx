import { Navigate, Outlet } from "react-router";
import useAuthContext from "../hooks/use-auth-context";
export default function PrivateRoute() {
  return useAuthContext().isAuthenticated ? (
    <Outlet />
  ) : (
    <Navigate to="/login" replace />
  );
}
