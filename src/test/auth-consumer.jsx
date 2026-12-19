import { useState } from "react";
import useAuthContext from "../hooks/use-auth-context";
// Solo para tests. Muestra los dos valores de forma independiente.
export default function AuthConsumer() {
  const { isAuthenticated, currentUser, login, logout } = useAuthContext();
  const [error, setError] = useState("");
  function enter(password) {
    setError("");
    login({ email: "ana@example.com", password }).catch((err) =>
      setError(err.response?.data?.message || err.message),
    );
  }
  return (
    <>
      <h1>{isAuthenticated ? "Con sesión" : "Sin sesión"}</h1>
      {currentUser === null ? (
        <p>Sin usuario</p>
      ) : (
        <p>
          {currentUser.name} · {currentUser.email}
        </p>
      )}
      <button onClick={() => enter("123456")}>Entrar</button>
      <button onClick={() => enter("incorrecta")}>
        Credenciales incorrectas
      </button>
      <button onClick={() => logout()}>Salir</button>
      {error && <p role="alert">{error}</p>}
    </>
  );
}
