import AuthForm from "../components/auth-form";
import useAuthContext from "../hooks/use-auth-context";

export default function Login() {
  const { login } = useAuthContext();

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
