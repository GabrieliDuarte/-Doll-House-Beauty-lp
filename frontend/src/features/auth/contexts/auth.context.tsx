import { createContext, useContext, useState, useEffect } from "react";
import type { ReactNode } from "react";
import type { Session, AuthContextData, LoginCredentials } from "../types/auth.types";
import { readSession, saveSession, clearSession } from "../storage/auth.storage";
import { login as loginService } from "../services/auth.service";

const AuthContext = createContext<AuthContextData | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    const savedSession = readSession();
    if (savedSession) {
      setSession(savedSession as unknown as Session);
    }
  }, []);

  function handleLoginSuccess(newSession: Session) {
    saveSession(newSession);
    setSession(newSession);
  }

  async function signIn(credentials: LoginCredentials) {
    const responseSession = await loginService(credentials);
    handleLoginSuccess(responseSession);
  }

  function signOut() {
    clearSession();
    setSession(null);
  }

  return (
    <AuthContext.Provider
      value={{
        session,
        isAuthenticated: !!session,
        signIn,
        signOut,
        handleLoginSuccess,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth deve ser usado dentro de um AuthProvider");
  }
  return context;
}