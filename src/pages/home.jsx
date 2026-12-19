import LibraryCard from "../components/library-card";
export default function Home() {
  // TODO 4 Obtén currentUser y logout del hook. Conecta el botón.
  const currentUser = null;
  return (
    <section>
      <span className="kicker">Área de socios</span>
      <h1>Mi carné</h1>
      {currentUser && <LibraryCard user={currentUser} />}
      <button type="button" className="btn w-100">
        Cerrar sesión
      </button>
    </section>
  );
}
