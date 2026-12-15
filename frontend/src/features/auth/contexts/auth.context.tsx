import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";
import { useQueryClient } from "@tanstack/react-query";
import type { Session, AuthContextData } from "../types/auth.types";
import { readSession, saveSession, clearSession } from "../storage/auth.storage";

const AuthContext = createContext<AuthContextData | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();
  const [session, setSession] = useState<Session | null>(() => readSession());

  function handleLoginSuccess(newSession: Session) {
    saveSession(newSession);
    setSession(newSession);
  }

  function signOut() {
    clearSession();
    setSession(null);
    queryClient.clear(); // evita que dados do usuário anterior apareçam para o próximo
  }

  return <AuthContext.Provider value={{ session, signOut, handleLoginSuccess }}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth deve ser usado dentro de um AuthProvider");
  }
  return context;
}
