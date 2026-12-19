import { useContext } from "react";
import AuthContext from "../contexts/auth-context";
export default function useAuthContext() {
  return useContext(AuthContext);
}
