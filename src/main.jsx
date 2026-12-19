import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";
import App from "./app";
import AuthContext from "./contexts/auth-context";


const root = createRoot(document.getElementById("root"));
async function start() {
  const { worker } = await import("./mocks/browser");
  await worker.start({ onUnhandledRequest: "bypass" });
  // TODO 1.3 Envuelve App con AuthProvider dentro del router.
  root.render(
    <StrictMode>
      <BrowserRouter>
        <AuthContext.Provider>
          <App />
        </AuthContext.Provider>
      </BrowserRouter>
    </StrictMode>,
  );
}
start().catch(() =>
  root.render(
    <p role="alert">No se pudo iniciar MSW. Usa localhost y recarga.</p>,
  ),
);
