import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";
import type { Session, AuthContextData, LoginCredentials } from "../types/auth.types";
import { readSession, saveSession, clearSession } from "../storage/auth.storage";
import { login as loginService } from "../services/auth.service";

const AuthContext = createContext<AuthContextData | undefined>(undefined);

function getInitialSession(): Session | null {
  try {
    const savedSession = readSession();
    return savedSession ? (savedSession as unknown as Session) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(() => getInitialSession());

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