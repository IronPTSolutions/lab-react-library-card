import LibraryCard from "../components/library-card";
import useAuthContext from "../hooks/use-auth-context";
export default function Home() {
  // TODO 4 Obtén currentUser y logout del hook. Conecta el botón.
  const {currentUser, logout} = useAuthContext();
  return (
    <section>
      <span className="kicker">Área de socios</span>
      <h1>Mi carné</h1>
      {currentUser && <LibraryCard user={currentUser} />}
      <button type="button" className="btn w-100" onClick={logout}>
        Cerrar sesión
      </button>
    </section>
  );
}
