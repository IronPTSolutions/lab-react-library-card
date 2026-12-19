import { Navigate } from "react-router";
export default function PrivateRoute() {
  // TODO 3.2 Renderiza Outlet si la sesión está activa.
  return <Navigate to="/login" replace />;
}
