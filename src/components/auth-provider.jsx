import { useState } from "react";
import AuthContext from "../contexts/auth-context";
import * as service from "../services/auth-service";
export default function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  function login(values) {
    return service.login(values).then((data) => {
      setToken(data.accessToken);
      setUser(data.user);
    });
  }
  function logout() {
    return service.logout(token).then(() => {
      setToken(null);
      setUser(null);
    });
  }
  return (
    <AuthContext.Provider
      value={{
        currentUser: user,
        isAuthenticated: Boolean(token),
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
