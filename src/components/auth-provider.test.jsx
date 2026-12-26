import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import AuthProvider from "./auth-provider";
import AuthConsumer from "../test/auth-consumer";

describe("AuthProvider", () => {

    it ("starts without a session", () => {
        render(
            <AuthProvider>
                <AuthConsumer />
            </AuthProvider>
        )

        expect(
            screen.getByRole("heading", {name: "Sin sesión"})
        ).toBeInTheDocument()

        expect(
            screen.getByText("Sin usuario")
        ).toBeInTheDocument()

        expect(
            screen.queryByRole("alert")
        ).not.toBeInTheDocument()
    })

    it ("logs in successfully", async () => {
        const user = userEvent.setup()

        render (
            <AuthProvider>
                <AuthConsumer />
            </AuthProvider>
        )

        await user.click(
            screen.getByRole("button", {name: "Entrar"})
        )

        await screen.findByRole("heading", {name: "Con sesión"})

        expect(
            screen.getByText("Ana Ruiz", {exact: false})
        ).toBeInTheDocument()

        expect(
            screen.getByText("ana@example.com", {exact: false})
        ).toBeInTheDocument()
    }) 

    it ("rejects incorrect credentials", async () => {
        const user = userEvent.setup()

        render (
            <AuthProvider>
                <AuthConsumer />
            </AuthProvider>
        )

        await user.click(
            screen.getByRole("button", {name: "Credenciales incorrectas"})
        )

        const alert = await screen.findByRole("alert")

        expect(alert).toHaveTextContent("El correo o la contraseña son incorrectos.")

        expect(
            screen.getByRole("heading", {name: "Sin sesión"})
        ).toBeInTheDocument()

        expect(
            screen.getByText("Sin usuario")
        ).toBeInTheDocument()
    })

    it("clears the session after logout", async () => {

    const user = userEvent.setup();

    render(
        <AuthProvider>
            <AuthConsumer />
        </AuthProvider>
    );

    await user.click(
        screen.getByRole("button", { name: "Entrar" })
    );

    await screen.findByText("Ana Ruiz", { exact: false });

    await user.click(
        screen.getByRole("button", { name: "Salir" })
    );

    await screen.findByRole("heading", {
        name: "Sin sesión"
    });

    expect(
        screen.getByText("Sin usuario")
    ).toBeInTheDocument();

    expect(
        screen.queryByText("Ana Ruiz", { exact: false })
    ).not.toBeInTheDocument();

    expect(
        screen.queryByText("ana@example.com", { exact: false })
    ).not.toBeInTheDocument();

    });
})