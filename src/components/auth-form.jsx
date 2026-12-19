import { useState } from "react";
export default function AuthForm({ onSubmit }) {
  const [values, setValues] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  function change(event) {
    setValues({ ...values, [event.target.name]: event.target.value });
    setError("");
  }
  function submit(event) {
    event.preventDefault();
    setBusy(true);
    onSubmit(values).catch((err) => {
      setError(err.response?.data?.message || err.message);
      setBusy(false);
    });
  }
  return (
    <form onSubmit={submit}>
      <fieldset disabled={busy}>
        <label htmlFor="email">Correo electrónico</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          className="form-control"
          value={values.email}
          onChange={change}
          required
        />
        <label htmlFor="password">Contraseña</label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          className="form-control"
          value={values.password}
          onChange={change}
          required
        />
        {error && <p role="alert">{error}</p>}
        <button className="btn w-100" type="submit">
          {busy ? "Enviando…" : "Iniciar sesión"}
        </button>
      </fieldset>
    </form>
  );
}
