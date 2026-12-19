import AuthForm from "../components/auth-form";
export default function Login() {
  // TODO 3.1 Sustituye esta función provisional por login del hook.
  function login() {
    return Promise.reject(
      new Error("Completa la iteración 3 para iniciar sesión."),
    );
  }
  return (
    <section>
      <span className="kicker">Área de socios</span>
      <h1>Tu biblioteca</h1>
      <p>Inicia sesión para consultar tu carné digital.</p>
      <AuthForm onSubmit={login} />
      <aside>
        Cuentas de prueba
        <br />
        <strong>ana@example.com · leo@example.com</strong>
        <br />
        Contraseña compartida <strong>123456</strong>
      </aside>
    </section>
  );
}
