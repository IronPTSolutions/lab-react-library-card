import { useContext } from "react";
import AuthContext from "../contexts/auth-context";

export default function useAuthContext() {

  const context = useContext(AuthContext)

  return context;
}
