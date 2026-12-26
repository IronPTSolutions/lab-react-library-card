import { useState } from "react";
import * as authService from "../services/auth-service";
import AuthContext from "../contexts/auth-context";

function AuthProvider ({children}) {
    const [accessToken, setAccessToken] = useState(null)
    const [currentUser, setCurrentUser] = useState(null)

    const isAuthenticated = Boolean(accessToken)

    async function login(values) {
        const data = await authService.login(values);

        setAccessToken(data.accessToken)
        setCurrentUser(data.user)
    }

    async function logout() {
        await authService.logout(accessToken);

        setAccessToken(null)
        setCurrentUser(null)
    }

    return (
        <AuthContext.Provider value={{isAuthenticated, currentUser, login, logout}}> {children} </AuthContext.Provider>
    )
}


export default AuthProvider;
