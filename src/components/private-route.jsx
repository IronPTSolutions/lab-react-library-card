import { Navigate, Outlet } from "react-router";
import useAuthContext from "../hooks/use-auth-context";
export default function PrivateRoute() {
  // TODO 3.2 Renderiza Outlet si la sesión está activa.
  if (useAuthContext().isAuthenticated) {
    return <Outlet />
  }
  return <Navigate to="/login" replace />;
}
