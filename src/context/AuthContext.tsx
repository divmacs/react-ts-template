import { createContext, useState, type ReactNode } from "react";
import type { LoginData } from "../components/Login";

interface AuthContextType {
  user: LoginData | null;
  login: (loginData: LoginData) => void;
  logout: () => void;
}

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<LoginData | null>(null);
  const login = (userData: LoginData) => {
    setUser(userData);
  };
  const logout = () => {
    setUser(null);
  };
  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}