import axios from "axios";
const api = axios.create({ baseURL: "/api" });
export function login(values) {
  return api.post("/login", values).then((response) => response.data);
}
export function logout(accessToken) {
  return api
    .post("/logout", null, {
      headers: { Authorization: "Bearer " + accessToken },
    })
    .then(() => undefined);
}
