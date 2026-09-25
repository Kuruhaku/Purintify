import { createContext, useContext } from "react";

export interface AuthUser {
  id: number;
  email: string;
  displayName: string;
  username: string;
  avatarColor: string;
  initials: string;
}

export interface AuthValue {
  token: string | null;
  user: AuthUser | null;
  isAuthenticated: boolean;
  login: (token: string, user: AuthUser) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthValue | null>(null);

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
}
