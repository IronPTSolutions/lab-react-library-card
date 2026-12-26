import { Routes, Route, Navigate } from "react-router";
import PrivateRoute from "./components/private-route";
import Home from "./pages/home";
import Login from "./pages/login";
import useAuthContext from "./hooks/use-auth-context";
export default function App() {
  // TODO 3.3 Si ya hay sesión, redirige desde /login a / con Navigate y replace.

  return (
    <main>
      <header>
        <span className="logo" aria-hidden="true">
          ❧
        </span>{" "}
        Biblioteca Alba
      </header>
      <Routes>
        <Route path="/login" element={useAuthContext().isAuthenticated ? <Navigate to="/" replace /> : <Login />} />
        <Route element={<PrivateRoute />}>
          <Route path="/" element={<Home />} />
        </Route>
      </Routes>
    </main>
  );
}
