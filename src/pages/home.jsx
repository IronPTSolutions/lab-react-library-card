import useAuthContext from "../hooks/use-auth-context";
import LibraryCard from "../components/library-card";
export default function Home() {
  const { currentUser, logout } = useAuthContext();
  return (
    <section>
      <span className="kicker">Área de socios</span>
      <h1>Mi carné</h1>
      {currentUser && <LibraryCard user={currentUser} />}
      <button onClick={logout} type="button" className="btn w-100">
        Cerrar sesión
      </button>
    </section>
  );
}
