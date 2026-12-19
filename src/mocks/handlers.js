import { http, HttpResponse } from "msw";
const accounts = [
  {
    email: "ana@example.com",
    password: "123456",
    name: "Ana Ruiz",
    memberId: "AL-0248",
    avatar: "/ana.svg",
  },
  {
    email: "leo@example.com",
    password: "123456",
    name: "Leo Martín",
    memberId: "AL-0716",
    avatar: "/leo.svg",
  },
];
export function createHandlers() {
  const sessions = new Set();
  return [
    http.post("/api/login", async ({ request }) => {
      const { email, password } = await request.json();
      const account = accounts.find(
        (a) => a.email === email && a.password === password,
      );
      if (!account)
        return HttpResponse.json(
          { message: "El correo o la contraseña son incorrectos." },
          { status: 401 },
        );
      const accessToken = crypto.randomUUID();
      sessions.add(accessToken);
      const { name, memberId, avatar } = account;
      return HttpResponse.json({
        accessToken,
        user: { name, email, memberId, avatar },
      });
    }),
    http.post("/api/logout", ({ request }) => {
      const token = request.headers
        .get("Authorization")
        ?.match(/^Bearer (.+)$/)?.[1];
      if (!sessions.delete(token))
        return HttpResponse.json(
          { message: "Sesión no válida." },
          { status: 401 },
        );
      return new HttpResponse(null, { status: 204 });
    }),
  ];
}
