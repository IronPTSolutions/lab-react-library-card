import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import AuthProvider from "./auth-provider";
import AuthConsumer from "../test/auth-consumer";
function setup() {
  const user = userEvent.setup();
  render(
    <AuthProvider>
      <AuthConsumer />
    </AuthProvider>,
  );
  return async (name) => user.click(screen.getByRole("button", { name }));
}
function expectSignedOut() {
  expect(
    screen.getByRole("heading", { name: "Sin sesión" }),
  ).toBeInTheDocument();
  expect(screen.getByText("Sin usuario")).toBeInTheDocument();
}
describe("AuthProvider", () => {
  it("empieza sin sesión, usuario ni alertas", () => {
    setup();
    expectSignedOut();
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("inicia sesión y comparte los datos de Ana", async () => {
    const click = setup();
    await click("Entrar");
    expect(
      await screen.findByRole("heading", { name: "Con sesión" }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Ana Ruiz · ana@example.com/)).toBeInTheDocument();
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("rechaza las credenciales incorrectas sin iniciar sesión", async () => {
    const click = setup();
    await click("Credenciales incorrectas");
    expect(await screen.findByRole("alert")).toHaveTextContent(
      "El correo o la contraseña son incorrectos.",
    );
    expectSignedOut();
  });

  it("borra la sesión y el usuario al salir", async () => {
    const click = setup();
    await click("Entrar");
    await screen.findByRole("heading", { name: "Con sesión" });
    expect(screen.getByText(/Ana Ruiz/)).toBeInTheDocument();
    await click("Salir");
    await screen.findByRole("heading", { name: "Sin sesión" });
    expectSignedOut();
    expect(screen.queryByText(/Ana Ruiz/)).not.toBeInTheDocument();
  });
});
