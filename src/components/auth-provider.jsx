import { useState } from "react";
import AuthContext from "../contexts/auth-context";
import * as authService from "../services/auth-service"

export default function AuthProvider({ children }) {
  const [accessToken, setAccessToken] = useState(null);
  const [user, setUser] = useState(null);

  function startSession(data) {
    setAccessToken(data.accessToken);
    setUser(data.user);
  }

  function login(values) {
    return authService.login(values).then(startSession);
  }

  function logout() {
    return authService.logout(accessToken).then(() => {
      setAccessToken(null);
      setUser(null);
    });
  }

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated: Boolean(accessToken),
        login,
        logout,
        currentUser: user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}