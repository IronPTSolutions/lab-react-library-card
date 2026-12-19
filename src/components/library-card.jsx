export default function LibraryCard({ user }) {
  return (
    <article>
      <div className="d-flex align-items-center gap-3">
        <img width="72" height="72" src={user.avatar} alt="" />
        <div>
          <h2>{user.name}</h2>
          {user.email}
        </div>
      </div>
      <hr />
      <span className="kicker">Número de socio</span>
      <div className="number">{user.memberId}</div>
      <div className="barcode" aria-hidden="true" />
    </article>
  );
}
