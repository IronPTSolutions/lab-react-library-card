import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import AuthProvider from "./auth-provider";
import AuthConsumer from "../test/auth-consumer";

describe("AuthProvider", () => {
  it("starts without a session or user", () => {
    render(
      <AuthProvider>
        <AuthConsumer />
      </AuthProvider>
    );

    expect(
      screen.getByRole("heading", { name: "Sin sesión" })
    ).toBeInTheDocument();

    expect(
      screen.getByText("Sin usuario")
    ).toBeInTheDocument();

    expect(
      screen.queryByRole("alert")
    ).not.toBeInTheDocument();
  });

  it("logs in with valid credentials", async () => {
    const user = userEvent.setup();

    render(
      <AuthProvider>
        <AuthConsumer />
      </AuthProvider>
    );

    await user.click(
      screen.getByRole("button", { name: "Entrar" })
    );

    expect(
      await screen.findByRole("heading", { name: "Con sesión" })
    ).toBeInTheDocument();

    expect(screen.getByText(/Ana Ruiz/)).toBeInTheDocument();
    expect(screen.getByText(/ana@example.com/)).toBeInTheDocument();
  });

  it("rejects invalid credentials", async () => {
    const user = userEvent.setup();

    render(
      <AuthProvider>
        <AuthConsumer />
      </AuthProvider>
    );

    await user.click(
      screen.getByRole("button", {
        name: "Credenciales incorrectas"
      })
    );

    expect(
      await screen.findByRole("alert")
    ).toHaveTextContent(
      "El correo o la contraseña son incorrectos."
    );

    expect(
      screen.getByRole("heading", { name: "Sin sesión" })
    ).toBeInTheDocument();

    expect(
      screen.getByText("Sin usuario")
    ).toBeInTheDocument();
  });

  it("logs out and clears the user data", async () => {
    const user = userEvent.setup();

    render(
      <AuthProvider>
        <AuthConsumer />
      </AuthProvider>
    );

    await user.click(
      screen.getByRole("button", { name: "Entrar" })
    );

    expect(
      await screen.findByText(/Ana Ruiz/)
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: "Salir" })
    );

    expect(
      await screen.findByRole("heading", { name: "Sin sesión" })
    ).toBeInTheDocument();

    expect(
      screen.getByText("Sin usuario")
    ).toBeInTheDocument();

    expect(
      screen.queryByText(/Ana Ruiz/)
    ).not.toBeInTheDocument();

    expect(
      screen.queryByText(/ana@example.com/)
    ).not.toBeInTheDocument();
  });
});